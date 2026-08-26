import { createHash, randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";

export type TokenType = "EMAIL_VERIFICATION" | "PASSWORD_RESET";

const TTL_MS: Record<TokenType, number> = {
  EMAIL_VERIFICATION: 24 * 60 * 60 * 1000,
  PASSWORD_RESET: 60 * 60 * 1000,
};

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function issueToken(userId: string, type: TokenType): Promise<string> {
  await prisma.authToken.deleteMany({ where: { userId, type } });

  const token = randomBytes(32).toString("hex");
  await prisma.authToken.create({
    data: {
      userId,
      type,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + TTL_MS[type]),
    },
  });

  return token;
}

export async function consumeToken(token: string, type: TokenType): Promise<string | null> {
  const record = await prisma.authToken.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!record || record.type !== type || record.usedAt || record.expiresAt <= new Date()) return null;

  await prisma.authToken.update({ where: { id: record.id }, data: { usedAt: new Date() } });
  return record.userId;
}
