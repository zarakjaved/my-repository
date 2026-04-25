import './globals.css';
import Link from 'next/link';
import { getSession } from '@/lib/session';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const session = getSession();

  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="header">
            <div>
              <h1>CRM MVP</h1>
              <p>Next.js + Postgres + Prisma</p>
            </div>
            <nav>
              <Link href="/">Dashboard</Link>
              <Link href="/contacts">Contacts</Link>
              <Link href="/deals">Deals</Link>
              <Link href="/tasks">Tasks</Link>
              {session ? (
                <form action="/api/auth/logout" method="post">
                  <button type="submit">Logout</button>
                </form>
              ) : (
                <Link href="/login">Login</Link>
              )}
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
