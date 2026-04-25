import { cookies } from 'next/headers';
import { AUTH_COOKIE, verifySession } from './auth';

export function getSession() {
  const token = cookies().get(AUTH_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}
