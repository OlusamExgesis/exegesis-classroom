"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, hashPassword, verifyPassword } from "@/lib/auth";
import { clientIp, consume, reset } from "@/lib/rate-limit";

export type FormState = { error?: string };

const LOGIN_LIMIT = 8;
const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const REGISTER_LIMIT = 5;
const REGISTER_WINDOW_MS = 60 * 60 * 1000;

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

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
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

  await createSession(user.id);
  redirect("/dashboard");
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = await clientIp();
  if (!consume(`login:${ip}`, LOGIN_LIMIT, LOGIN_WINDOW_MS)) {
    return { error: "Too many login attempts. Try again in a few minutes." };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return { error: "Invalid email or password" };
  }

  reset(`login:${ip}`);
  await createSession(user.id);
  redirect("/dashboard");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/login");
}
