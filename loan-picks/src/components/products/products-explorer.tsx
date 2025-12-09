'use client';

import { useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { ProductCard } from "./product-card";
import { ProductChat } from "./product-chat";
import { FiltersBar, type FilterState } from "./filters-bar";
import type { LoanProduct } from "@/lib/schemas";

type Props = {
  initial: LoanProduct[];
};

const defaultFilters: FilterState = {
  bank: "",
  aprRange: [7.5, 17],
  minIncome: 80000,
  minCreditScore: 750,
};

export function ProductsExplorer({ initial }: Props) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [products, setProducts] = useState<LoanProduct[]>(initial);
  const [loading, setLoading] = useState(false);
  const [chatProduct, setChatProduct] = useState<LoanProduct | null>(null);
  const [open, setOpen] = useState(false);

  const queryString = useMemo(() => {
    const params = new URLSearchParams({
      bank: filters.bank,
      aprMin: filters.aprRange[0].toString(),
      aprMax: filters.aprRange[1].toString(),
      minIncome: filters.minIncome.toString(),
      minCreditScore: filters.minCreditScore.toString(),
    });
    return params.toString();
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?${queryString}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error ?? "Unable to fetch products");
        }
        setProducts(data.products);
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        toast.error(
          error instanceof Error ? error.message : "Failed to load products",
        );
      } finally {
        setLoading(false);
      }
    };
    const debounce = setTimeout(() => {
      void load();
    }, 220);
    return () => {
      clearTimeout(debounce);
      controller.abort();
    };
  }, [queryString]);

  const openChat = (product: LoanProduct) => {
    setChatProduct(product);
    setOpen(true);
  };

  return (
    <section className="space-y-5">
      <FiltersBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(defaultFilters)}
      />
      <div className="flex items-center justify-between text-sm text-slate-300">
        <p>
          Showing <span className="text-white">{products.length}</span> products
          grounded to your filters.
        </p>
        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin text-sky-300" />
            Updating results...
          </div>
        )}
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center text-slate-200">
          No products match these filters. Try widening the APR or lowering income/score
          requirements.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAsk={openChat}
            />
          ))}
        </div>
      )}

      <ProductChat product={chatProduct} open={open} onOpenChange={setOpen} />
    </section>
  );
}
