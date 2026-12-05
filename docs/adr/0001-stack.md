# ADR 0001 • App Router and Node.js

Status — Accepted for Phase 01.

Use the Next.js App Router, React and strict TypeScript on Node.js 24 LTS. Use npm with a committed lockfile. Keep the domain independent of Next.js. Mark server-only modules at their import boundaries so Next.js rejects client imports. Vercel is the eventual Node.js deployment target. [Next.js installation](https://nextjs.org/docs/app/getting-started/installation) · [Next.js server and client components](https://nextjs.org/docs/app/getting-started/server-and-client-components) · [Node.js release schedule](https://nodejs.org/en/about/previous-releases) · [Vercel Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

Use PostgreSQL with provider-neutral SQL and a reviewed typed migration tool in Phase 04. Phase 01 can run a production build using only synthetic fixtures. Keep app configuration separate across local, preview and production environments. [Vercel environments](https://vercel.com/docs/deployments/environments)
