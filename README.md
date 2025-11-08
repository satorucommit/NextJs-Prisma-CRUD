````markdown
# next-prisma-crud

A minimal Next.js + Prisma CRUD starter using the App Router, TypeScript, and PostgreSQL (configured via the `DATABASE_URL` environment variable). It includes examples for creating, reading, updating and deleting posts and API routes under `app/api/posts`.

This README adds basic project-specific setup and database instructions while preserving the original content below.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Project setup (local)

These project-specific steps will get the app running locally and connect it to your PostgreSQL database.

- Install dependencies:

```powershell
npm install
# or pnpm install
```

- Create a `.env` file in the project root with a `DATABASE_URL` value pointing to your Postgres instance. Example:

```
DATABASE_URL="postgres://postgres:yourpassword@localhost:5432/next_prisma_crud"
```

- Run Prisma migrations to create the database schema and generate the client:

```powershell
npx prisma migrate dev --name init
npx prisma generate
```

- Start the development server:

```powershell
npm run dev
# open http://localhost:3000
```

Notes:

- The Prisma schema is at `prisma/schema.prisma` and expects a PostgreSQL datasource (see `DATABASE_URL`).
- The Prisma client is imported from `src/lib/prisma.ts` and is used by the API routes under `app/api/posts`.
- Application pages are under `app/` (App Router). Post-related UI lives in `app/posts` and forms/components are in `src/components`.

````
````markdown
# next-prisma-crud

A minimal Next.js + Prisma CRUD starter using the App Router, TypeScript, and PostgreSQL (configured via the `DATABASE_URL` environment variable). It includes examples for creating, reading, updating and deleting posts and API routes under `app/api/posts`.

This README adds basic project-specific setup and database instructions while preserving the original content below.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Project setup (local)

These project-specific steps will get the app running locally and connect it to your PostgreSQL database.

- Install dependencies:

```powershell
npm install
# or pnpm install
```

- Create a `.env` file in the project root with a `DATABASE_URL` value pointing to your Postgres instance. Example:

```
DATABASE_URL="postgres://postgres:yourpassword@localhost:5432/next_prisma_crud"
```

- Run Prisma migrations to create the database schema and generate the client:

```powershell
npx prisma migrate dev --name init
npx prisma generate
```

- Start the development server:

```powershell
npm run dev
# open http://localhost:3000
```

Notes:

- The Prisma schema is at `prisma/schema.prisma` and expects a PostgreSQL datasource (see `DATABASE_URL`).
- The Prisma client is imported from `src/lib/prisma.ts` and is used by the API routes under `app/api/posts`.
- Application pages are under `app/` (App Router). Post-related UI lives in `app/posts` and forms/components are in `src/components`.

````
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
