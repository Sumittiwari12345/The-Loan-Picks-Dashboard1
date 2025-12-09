# Loan Picks Dashboard

Next.js 16 + TypeScript dashboard for exploring personalized loan products, filtering the full catalogue, and chatting with an AI assistant that is grounded to loan data.

## Stack
- Next.js App Router, React Compiler, TypeScript (strict)
- Tailwind CSS v3 + shadcn/ui primitives
- Supabase/PostgreSQL data source (mock fallback provided)
- Zod-validated route handlers
- OpenAI (or deterministic fallback) for product Q&A

## Run locally
```bash
cp .env.local.example .env.local   # add Supabase + OpenAI keys
npm install
npm run dev
```
Visit `http://localhost:3000` for the dashboard and `http://localhost:3000/products` for the full catalogue.

## Environment
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...    # needed for seeding
OPENAI_API_KEY=...               # optional; fallback answers are used when absent
OPENAI_MODEL=gpt-4o-mini         # optional override
```

## Database & seeding
- Expected table: `products` (schema aligned with the prompt), plus optional `ai_chat_messages`.
- Create the table using the provided reference DDL in the assignment, then seed mock products into your hosted DB:
  - `POST /api/seed` (requires `SUPABASE_SERVICE_ROLE_KEY`) upserts the mock dataset into `products`.
- If Supabase env vars are missing or the hosted DB is unreachable, the app automatically serves the in-repo mock dataset so the UI still works while keeping the codepath ready for hosted data.

## API contracts
- `GET /api/products?bank=&aprMin=&aprMax=&minIncome=&minCreditScore=&limit=`  
  Returns `{ source, products, count }`, filtering by bank (fuzzy), APR range, income/score ceilings, and optional limit. Zod-validated.
- `POST /api/ai/ask`  
  Body: `{ productId: uuid, message: string, history: [{ role: "user"|"assistant", content: string }] }`  
  Response: `{ answer, citations?, source }`. If no OpenAI key is set, a grounded fallback answer is returned.
- `POST /api/seed`  
  Upserts mock products into the configured Supabase project using the service role key.

## UI highlights
- Dashboard shows Top 5 matches with a "Best Match" card and dynamic badges (APR, docs, prepayment, income/score gates).
- All Products page includes bank search, APR slider, income and credit score filters, and per-product chat.
- "Ask About Product" opens a sheet/drawer chat that only uses the selected product's structured fields and FAQs; includes loading/error states via toasts.

## Deployment
Deploy on Vercel (or Amplify) with the environment variables above. No build-time secrets are baked in; everything is resolved at runtime route handlers.
