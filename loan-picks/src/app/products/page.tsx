import { ProductsExplorer } from "@/components/products/products-explorer";
import { getProducts } from "@/lib/db";

export default async function ProductsPage() {
  const initialProducts = await getProducts({});

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/60 p-6 shadow-lg shadow-sky-500/10">
        <div className="pointer-events-none absolute inset-0 opacity-40 blur-3xl" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(125,211,252,0.25),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(129,140,248,0.22),transparent_32%)]" />
        </div>
        <div className="relative grid gap-4 md:grid-cols-[1.6fr,1fr] md:items-center">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-sky-200">
              Catalogue
            </p>
            <h1 className="text-3xl font-semibold text-white">All loan products</h1>
            <p className="text-slate-200">
              Filter across banks, APR range, income eligibility, and credit score.
              Every card stays in one look and plugs into the AI copilot for
              product-specific questions.
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-slate-100">
                Uniform square cards
              </span>
              <span className="rounded-full border border-sky-400/25 bg-sky-500/20 px-3 py-1 text-sky-100">
                AI chat per product
              </span>
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-slate-100">
                Live filters
              </span>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-100 shadow-inner shadow-sky-500/10">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-300">
                  Need clarity?
                </p>
                <p className="text-base text-white">
                  Click “Ask about product” on any card to open the grounded AI chat.
                </p>
              </div>
              <div className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-100">
                Copilot On
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-300">
              Answers cite product data: APR, tenure, fees, eligibility, and FAQ
              snippets. No account needed.
            </p>
          </div>
        </div>
      </section>
      <ProductsExplorer initial={initialProducts} />
    </div>
  );
}
