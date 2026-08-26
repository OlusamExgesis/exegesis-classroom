"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, hashPassword, verifyPassword } from "@/lib/auth";
import { sendPasswordResetEmail, sendVerificationEmail } from "@/lib/email";
import { consumeToken, issueToken } from "@/lib/tokens";
import { clientIp, consume, reset } from "@/lib/rate-limit";
import { HONEYPOT_FIELD } from "@/components/honeypot";

export type FormState = { error?: string; success?: string };

const LOGIN_LIMIT = 8;
const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const ACCOUNT_LIMIT = 5;
const ACCOUNT_WINDOW_MS = 15 * 60 * 1000;
const REGISTER_LIMIT = 5;
const REGISTER_WINDOW_MS = 60 * 60 * 1000;
const EMAIL_LIMIT = 5;
const EMAIL_WINDOW_MS = 60 * 60 * 1000;

const strongPassword = z
  .string()
  .min(10, "Password must be at least 10 characters")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[0-9]/, "Password must contain a number");

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  password: strongPassword,
  accessCode: z.string().min(1, "An access code is required to enrol"),
});

const emailSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

const resetSchema = z.object({
  token: z.string().min(1, "Reset token is missing"),
  password: strongPassword,
});

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

function isBot(formData: FormData): boolean {
  const trap = formData.get(HONEYPOT_FIELD);
  return typeof trap === "string" && trap.trim().length > 0;
}

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { error: "That request could not be processed." };

  const ip = await clientIp();
  if (!consume(`register:${ip}`, REGISTER_LIMIT, REGISTER_WINDOW_MS)) {
    return { error: "Too many sign-up attempts. Try again later." };
  }

  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    accessCode: formData.get("accessCode"),
  });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const studentCode = process.env.STUDENT_ACCESS_CODE;
  const teacherCode = process.env.TEACHER_ACCESS_CODE;
  if (!studentCode) return { error: "Sign-up is closed. Contact Exegesis Adullam for access." };

  let role: "STUDENT" | "TEACHER";
  if (teacherCode && parsed.data.accessCode === teacherCode) {
    role = "TEACHER";
  } else if (parsed.data.accessCode === studentCode) {
    role = "STUDENT";
  } else {
    return { error: "That access code is not valid" };
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { error: "An account with that email already exists" };

  const user = await prisma.user.create({
    data: {
      email,
      name: parsed.data.name,
      role,
      passwordHash: await hashPassword(parsed.data.password),
    },
  });

  const token = await issueToken(user.id, "EMAIL_VERIFICATION");
  await sendVerificationEmail(user.email, user.name, token);

  redirect(`/verify-email?email=${encodeURIComponent(user.email)}`);
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { error: "Invalid email or password" };

  const ip = await clientIp();
  if (!consume(`login:${ip}`, LOGIN_LIMIT, LOGIN_WINDOW_MS)) {
    return { error: "Too many login attempts. Try again in a few minutes." };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const email = parsed.data.email.toLowerCase();
  if (!consume(`login-account:${email}`, ACCOUNT_LIMIT, ACCOUNT_WINDOW_MS)) {
    return { error: "This account is temporarily locked after too many failed attempts. Try again in 15 minutes." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return { error: "Invalid email or password" };
  }

  reset(`login:${ip}`);
  reset(`login-account:${email}`);

  if (!user.emailVerified) {
    redirect(`/verify-email?email=${encodeURIComponent(user.email)}`);
  }

  await createSession(user.id);
  redirect("/dashboard");
}

export async function resendVerification(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) {
    return { success: "If that account still needs confirming, a new link is on its way." };
  }

  const ip = await clientIp();
  if (!consume(`verify:${ip}`, EMAIL_LIMIT, EMAIL_WINDOW_MS)) {
    return { error: "Too many requests. Try again later." };
  }

  const parsed = emailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (user && !user.emailVerified) {
    const token = await issueToken(user.id, "EMAIL_VERIFICATION");
    await sendVerificationEmail(user.email, user.name, token);
  }

  return { success: "If that account still needs confirming, a new link is on its way." };
}

export async function requestPasswordReset(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) {
    return { success: "If that email is registered, a reset link is on its way." };
  }

  const ip = await clientIp();
  if (!consume(`forgot:${ip}`, EMAIL_LIMIT, EMAIL_WINDOW_MS)) {
    return { error: "Too many requests. Try again later." };
  }

  const parsed = emailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (user) {
    if (!consume(`forgot-account:${user.email}`, 3, EMAIL_WINDOW_MS)) {
      return { success: "If that email is registered, a reset link is on its way." };
    }
    const token = await issueToken(user.id, "PASSWORD_RESET");
    await sendPasswordResetEmail(user.email, user.name, token);
  }

  return { success: "If that email is registered, a reset link is on its way." };
}

export async function resetPassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = await clientIp();
  if (!consume(`reset:${ip}`, EMAIL_LIMIT, EMAIL_WINDOW_MS)) {
    return { error: "Too many attempts. Try again later." };
  }

  const parsed = resetSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const userId = await consumeToken(parsed.data.token, "PASSWORD_RESET");
  if (!userId) return { error: "That reset link is invalid or has expired. Request a new one." };

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(parsed.data.password), emailVerified: new Date() },
  });
  await prisma.authToken.deleteMany({ where: { userId } });

  redirect("/login?reset=1");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/login");
}
