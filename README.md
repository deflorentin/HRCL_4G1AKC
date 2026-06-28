# 📡 Ham Radio Contact Logger

A full-stack web app for logging amateur radio contacts (QSOs). Built with Next.js 14, TypeScript, Tailwind CSS, Prisma, and SQLite.

---

## Features

- 🔐 Login and registration with your callsign
- 📋 Log contacts with Name, Callsign, Grid Locator, Country, Signal (RST), and Notes
- 🕐 Automatic UTC date/time stamping on every contact
- 🔍 Search contacts by callsign, name, country, or date range
- 🪖 Military green themed UI

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in:
- `NEXTAUTH_SECRET` — generate one with: `openssl rand -base64 32`
- Leave `DATABASE_URL` and `NEXTAUTH_URL` as-is for local development

### 3. Set up the database

```bash
# Create the SQLite database and apply the schema
npx prisma migrate dev --name init

# (Optional) Add demo data so you can log in right away
npm run db:seed
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Demo credentials (if you ran the seed):**
- Callsign: `W1AW`
- Password: `password123`

---

## Running Tests

```bash
npm test
```

---

## Project Structure

```
ham-logger/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth handler
│   │   ├── contacts/             # GET + POST contacts
│   │   ├── contacts/[id]/        # DELETE contact
│   │   ├── register/             # User registration
│   │   └── search/               # Search contacts
│   ├── dashboard/                # Main logging page
│   ├── login/                    # Login page
│   ├── register/                 # Registration page
│   ├── search/                   # Search page
│   └── layout.tsx                # Root layout
├── components/
│   ├── Input.tsx                 # Reusable input field
│   ├── Navbar.tsx                # Navigation bar
│   └── Providers.tsx             # Session provider
├── lib/
│   ├── auth.ts                   # NextAuth config
│   ├── db.ts                     # Prisma client singleton
│   └── formatUTC.ts              # UTC date formatting
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Demo data
├── types/
│   └── index.ts                  # Shared TypeScript types
└── __tests__/                    # Test files
```

---

## Deploying to Vercel

> ⚠️ **Important**: SQLite stores data as a local file. Vercel's serverless functions don't persist local files between requests. For production, switch to a hosted Postgres database (free options: [Neon](https://neon.tech) or [Railway](https://railway.app)).

### To deploy with SQLite (demo/testing only):

1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Add environment variables:
   - `DATABASE_URL` = `file:./dev.db`
   - `NEXTAUTH_SECRET` = your generated secret
   - `NEXTAUTH_URL` = your Vercel app URL (e.g. `https://ham-logger.vercel.app`)
4. Click Deploy

### To deploy with Postgres (recommended for real use):

1. Create a free Postgres database at [neon.tech](https://neon.tech)
2. Copy the connection string
3. In `prisma/schema.prisma`, change `provider = "sqlite"` to `provider = "postgresql"`
4. Set `DATABASE_URL` to your Postgres connection string in Vercel
5. Deploy — Vercel will run `prisma migrate deploy` automatically via `vercel.json`

---

## Useful Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start development server |
| `npm test` | Run all tests |
| `npm run db:migrate` | Apply schema changes to the database |
| `npm run db:studio` | Open Prisma Studio (visual DB browser) |
| `npm run db:seed` | Load demo data |
| `npm run build` | Build for production |
