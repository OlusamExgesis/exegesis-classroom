import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
import { consumeToken } from "@/lib/tokens";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");
  const invalid = new URL("/verify-email?status=invalid", request.nextUrl.origin);

  if (!token) return NextResponse.redirect(invalid);

  const userId = await consumeToken(token, "EMAIL_VERIFICATION");
  if (!userId) return NextResponse.redirect(invalid);

  await prisma.user.update({ where: { id: userId }, data: { emailVerified: new Date() } });
  await createSession(userId);

  return NextResponse.redirect(new URL("/dashboard", request.nextUrl.origin));
}
