# Next.js 15 Starter Kit

Production-ready starter with **Next.js 15** (App Router), **Auth.js v5**, **Drizzle ORM**, and **Neon PostgreSQL**.

## Tech Stack

| Layer          | Technology                                |
| -------------- | ----------------------------------------- |
| Framework      | Next.js 15 (App Router) + TypeScript      |
| Database       | Neon PostgreSQL via Drizzle ORM (neon-http)|
| Authentication | Auth.js v5 (Beta) — Credentials Provider  |
| Validation     | Zod                                       |
| UI             | Tailwind CSS, lucide-react, sonner        |
| Architecture   | Server Actions (no API routes)            |

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and add your values:

```env
DATABASE_URL="postgresql://user:password@host.neon.tech/dbname?sslmode=require"
AUTH_SECRET="generate-with-npx-auth-secret"
```

> **⚠️ Important:** `AUTH_SECRET` is **required** for production. Generate it with `npx auth secret`. Without it, NextAuth will throw an error on deployment.

### 3. Sync the database

**For prototyping** (fast, no migration files):

```bash
npm run db:push
```

**For production** (versioned migration files):

```bash
npm run db:generate
npm run db:migrate
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── actions/
│   └── auth.ts           # Server Actions (signUp, login, logout)
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── api/auth/[...nextauth]/route.ts
│   ├── dashboard/page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   └── page.tsx
├── components/
│   └── ui/
│       └── submit-button.tsx
├── db/
│   ├── index.ts          # Neon HTTP connection
│   └── schema.ts         # Drizzle schema (users table)
├── lib/
│   └── validators.ts     # Zod schemas
├── auth.config.ts        # Edge-compatible auth config
├── auth.ts               # Full Auth.js config + Credentials
└── middleware.ts          # Route protection
```

## Auth Architecture

This starter uses Auth.js v5's **split configuration** pattern:

- **`auth.config.ts`** — Edge-compatible config used by the middleware. Contains route protection logic but no Node.js dependencies.
- **`auth.ts`** — Full configuration with Credentials provider, bcryptjs password hashing, and JWT/session callbacks.
- **`middleware.ts`** — Uses `auth.config.ts` to protect routes at the Edge.

## Scripts

| Script            | Description                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start development server                           |
| `npm run build`   | Build for production                                |
| `npm run start`   | Start production server                             |
| `npm run db:push` | Push schema to Neon directly (fast prototyping)     |
| `npm run db:generate` | Generate versioned migration files             |
| `npm run db:migrate`  | Run migration files against Neon               |
| `npm run db:studio`   | Open Drizzle Studio GUI                        |

## Adding Shadcn/ui Components

The project is pre-configured for Shadcn/ui. Add components with:

```bash
npx shadcn@latest add button
```

## License

MIT
