'use client';

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ProductCard } from "./product-card";
import { ProductChat } from "./product-chat";
import { rankProducts } from "@/lib/products";
import type { LoanProduct } from "@/lib/schemas";

type Props = {
  products: LoanProduct[];
};

export function TopFive({ products }: Props) {
  const ranked = useMemo(() => rankProducts(products).slice(0, 5), [products]);
  const [chatProduct, setChatProduct] = useState<LoanProduct | null>(null);
  const [open, setOpen] = useState(false);

  const openChat = (product: LoanProduct) => {
    setChatProduct(product);
    setOpen(true);
  };

  if (ranked.length === 0) return null;

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-sky-500/20 p-2 text-sky-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Personalized picks
            </p>
            <h2 className="text-2xl font-semibold text-white">Top 5 matches</h2>
          </div>
        </div>
        <Badge className="border border-sky-400/40 bg-sky-500/20 text-sky-100">
          Tuned with your filters
        </Badge>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {ranked.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={product}
            highlight={idx === 0}
            rankLabel={idx === 0 ? "Best match" : `#${idx + 1}`}
            onAsk={openChat}
          />
        ))}
      </div>

      <ProductChat
        product={chatProduct}
        open={open}
        onOpenChange={setOpen}
      />
    </section>
  );
}
