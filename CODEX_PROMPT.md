# Build Task: candidate-interview-scheduler

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: candidate-interview-scheduler
HEADLINE: Automatically schedule interviews across time zones
WHAT: Coordinates interview scheduling between multiple interviewers and candidates with timezone optimization
WHY: Coordinating technical interviews across multiple people and timezones is a scheduling nightmare
WHO PAYS: HR teams and engineering managers
NICHE: hr-hiring
PRICE: $$15/mo

ARCHITECTURE SPEC:
A Next.js web app with calendar integration that automatically finds optimal interview slots across multiple timezones. Uses Calendly-style availability collection and smart scheduling algorithms to coordinate between candidates and interview panels.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/schedule/[id]/page.tsx
- app/api/calendars/route.ts
- app/api/schedule/route.ts
- app/api/webhooks/lemon-squeezy/route.ts
- components/AvailabilityPicker.tsx
- components/InterviewerSelector.tsx
- components/TimezoneConverter.tsx
- lib/calendar-integrations.ts
- lib/scheduling-algorithm.ts
- lib/timezone-utils.ts
- lib/lemon-squeezy.ts

DEPENDENCIES: next, tailwindcss, @lemonsqueezy/lemonsqueezy.js, date-fns, date-fns-tz, google-calendar-api, outlook-calendar-api, prisma, @prisma/client, next-auth, react-big-calendar, lucide-react

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/candidate-interview-scheduler
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019defa6-c7c0-75e0-8e9c-dc8016b3ec30
--------
user
# Build Task: candidate-interview-scheduler

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: candidate-interview-scheduler
H
Please fix the above errors and regenerate.