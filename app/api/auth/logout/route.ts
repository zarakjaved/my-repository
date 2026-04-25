import { AUTH_COOKIE } from '@/lib/auth';
import { serialize } from 'cookie';

export async function POST() {
  return new Response(null, {
    status: 303,
    headers: {
      Location: '/login',
      'Set-Cookie': serialize(AUTH_COOKIE, '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 0
      })
    }
  });
}
