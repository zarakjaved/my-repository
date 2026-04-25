import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from './prisma';

const AUTH_COOKIE = 'crm_auth';

export type SessionPayload = {
  userId: string;
  email: string;
  fullName: string;
};

export async function authenticate(email: string, password: string): Promise<string | null> {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return null;

  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not configured');

  return jwt.sign(
    { userId: user.id, email: user.email, fullName: user.fullName } satisfies SessionPayload,
    secret,
    { expiresIn: '8h' }
  );
}

export function verifySession(token: string): SessionPayload | null {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;

  try {
    return jwt.verify(token, secret) as SessionPayload;
  } catch {
    return null;
  }
}

export { AUTH_COOKIE };
