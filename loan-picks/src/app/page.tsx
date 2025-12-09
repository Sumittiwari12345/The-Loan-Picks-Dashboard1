import Link from "next/link";

import { TopFive } from "@/components/products/top-five";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProducts, isUsingHostedDb } from "@/lib/db";

export default async function Home() {
  const topProducts = await getProducts({ limit: 5 });

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/15 via-slate-900 to-indigo-700/20 p-8 shadow-2xl shadow-sky-500/20">
        <div className="absolute inset-0 opacity-25 blur-3xl" aria-hidden>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(125,211,252,0.35),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(129,140,248,0.4),transparent_32%)]" />
        </div>
        <div className="relative grid gap-6 lg:grid-cols-[1.4fr,1fr]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              AI grounded to product data
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-white lg:text-5xl">
              Find the loan that fits your story, not just the rate sheet.
            </h1>
            <p className="max-w-2xl text-lg text-slate-200">
              We shortlist your top matches across banks, explain the fine print, and
              let you chat with an assistant that only answers from verified product
              data.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="bg-white text-slate-900 hover:bg-slate-100"
              >
                <Link href="/products">Explore all products</Link>
              </Button>
              <Button
                variant="ghost"
                asChild
                className="border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <Link href="#top">View top 5 picks</Link>
              </Button>
              <Badge className="border-white/20 bg-white/15 text-xs text-white">
                {isUsingHostedDb ? "Hosted database" : "Mock data fallback"}
              </Badge>
            </div>
          </div>
          <div className="grid gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-slate-100 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Grounding model</span>
              <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-100">
                OpenAI / fallback
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-slate-100">
              <Stat label="Products" value="Top 5 first" />
              <Stat label="Tenure span" value="6 - 360 mo" />
              <Stat label="Credit band" value="640 - 720+" />
            </div>
            <div className="rounded-xl bg-slate-950/60 p-4 text-left">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Why this matters
              </p>
              <p className="text-base text-slate-100">
                We ground every AI response in loan fields + FAQs. If a question is
                outside that context, you&apos;ll get a safe fallback instead of
                hallucinations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div id="top" className="scroll-mt-24">
        <TopFive products={topProducts} />
      </div>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-white">Want to compare more?</h3>
            <p className="text-sm text-slate-300">
              Dive into the full catalogue with filters for bank, APR, income, and
              credit score.
            </p>
          </div>
          <Button
            asChild
            variant="secondary"
            className="border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <Link href="/products">Open All Products</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col rounded-lg border border-white/10 bg-white/10 p-3 text-left">
      <span className="text-xs uppercase tracking-wide text-slate-300">
        {label}
      </span>
      <span className="text-lg font-semibold text-white">{value}</span>
    </div>
  );
}
