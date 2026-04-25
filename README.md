# CRM MVP (Recommended Defaults)

A starter CRM built with **Next.js + PostgreSQL + Prisma**. It includes:

- Email/password login (JWT cookie session)
- Contacts management
- Deals pipeline list
- Tasks list
- Dashboard with aggregate metrics
- Prisma schema + seed data

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Start PostgreSQL:

```bash
docker compose up -d
```

3. Create env file:

```bash
cp .env.example .env
```

4. Run migrations + seed:

```bash
npm run prisma:migrate -- --name init
npm run prisma:seed
```

5. Start app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Seeded login

- Email: `admin@example.com`
- Password: `admin1234`

## Notes

- This is an MVP scaffold designed to be extended with multi-tenancy, advanced reports, and integrations.
- For production, rotate `JWT_SECRET`, enforce HTTPS, and add CSRF protection.
