# ERS Group

Marketing site for **ERS Group** — built with [Next.js 15](https://nextjs.org) (App Router) and [Tailwind CSS v4](https://tailwindcss.com), deployed on [Vercel](https://vercel.com).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Editing content

All copy lives in `app/page.tsx`:

- **Services** — the `services` array
- **Stats** — the `stats` array
- **About / contact** — inline in the JSX

Site metadata (title, description, social preview) is in `app/layout.tsx`.

## Scripts

| Command         | Description                       |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the local dev server        |
| `npm run build` | Production build                  |
| `npm run start` | Serve the production build        |
| `npm run lint`  | Run ESLint                        |

## Deploying

Pushing to the `main` branch automatically deploys to production on Vercel.
Pull requests get their own preview URL.
