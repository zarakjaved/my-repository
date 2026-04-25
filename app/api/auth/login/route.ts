import { authenticate, AUTH_COOKIE } from '@/lib/auth';
import { serialize } from 'cookie';

export async function POST(request: Request) {
  const { email, password } = (await request.json()) as { email?: string; password?: string };

  if (!email || !password) {
    return new Response(JSON.stringify({ error: 'Email and password are required.' }), { status: 400 });
  }

  const token = await authenticate(email, password);

  if (!token) {
    return new Response(JSON.stringify({ error: 'Invalid credentials.' }), { status: 401 });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Set-Cookie': serialize(AUTH_COOKIE, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 8
      })
    }
  });
}
