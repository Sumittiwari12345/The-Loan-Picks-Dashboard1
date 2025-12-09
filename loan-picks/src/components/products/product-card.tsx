"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatPercent, formatTenure } from "@/lib/formatters";
import { deriveBadges, loanTypeLabel } from "@/lib/products";
import type { LoanProduct } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type Props = {
  product: LoanProduct;
  highlight?: boolean;
  rankLabel?: string;
  onAsk?: (product: LoanProduct) => void;
  size?: "md" | "sm";
};

export function ProductCard({
  product,
  highlight,
  rankLabel,
  onAsk,
}: Props) {
  const badges = deriveBadges(product);
  const bankMark =
    product.bank.trim().length > 1
      ? product.bank
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase()
      : product.bank.slice(0, 2).toUpperCase();

  return (
    <Card
      className={cn(
        "group relative h-full overflow-hidden border border-white/8 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 text-slate-50 shadow-xl shadow-black/30 transition hover:-translate-y-1 hover:border-white/15 hover:shadow-sky-500/10",
        highlight &&
          "border-sky-400/40 bg-gradient-to-br from-slate-900 via-sky-500/12 to-slate-950",
      )}
    >
      {highlight ? (
        <div className="absolute right-4 top-4 flex w-28 flex-col items-center rounded-xl bg-white/20 px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-sky-500/30 backdrop-blur">
          <span className="text-[10px] text-white/80">Best match</span>
          <span className="text-[10px] text-white/70">APR</span>
          <span className="text-2xl font-semibold leading-tight text-white">
            {formatPercent(product.rate_apr)}
          </span>
          <span className="text-[11px] font-normal normal-case text-slate-100">
            {formatTenure(product.tenure_min_months, product.tenure_max_months)}
          </span>
        </div>
      ) : (
        rankLabel && (
          <div className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-sky-500/30">
            {rankLabel}
          </div>
        )
      )}
      <CardHeader className={cn("pb-3", highlight && "pr-28")}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 text-sm font-semibold text-white shadow-md shadow-sky-500/30">
              {bankMark}
            </div>
            <div className="space-y-1.5">
              <CardTitle className="text-xl text-white">
                {product.product_name}
              </CardTitle>
              <CardDescription className="text-sm text-slate-300">
                {product.bank} • {loanTypeLabel[product.loan_type]}
              </CardDescription>
            </div>
          </div>
          <div className="flex flex-col items-end rounded-lg bg-white/10 px-3 py-2 text-right text-sm text-slate-200">
            <p className="text-xs uppercase tracking-wide text-slate-300">
              APR
            </p>
            <p className="text-2xl font-semibold text-white">
              {formatPercent(product.rate_apr)}
            </p>
            <p className="text-xs text-slate-300">
              {formatTenure(
                product.tenure_min_months,
                product.tenure_max_months,
              )}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-100 sm:grid-cols-3">
          <Metric label="Min income" value={formatCurrency(product.min_income)} />
          <Metric label="Credit score" value={`≥ ${product.min_credit_score}`} />
          <Metric label="Processing fee" value={`${product.processing_fee_pct}%`} />
        </div>
        <p className="text-sm leading-relaxed text-slate-100">
          {product.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          {badges.slice(0, 6).map((badge) => (
            <Badge
              key={`${product.id}-${badge}`}
              className="border-white/10 bg-white/10 text-xs text-white"
            >
              {badge}
            </Badge>
          ))}
        </div>
        <Separator className="border-white/10" />
        <div className="grid grid-cols-3 gap-2 text-xs text-slate-300">
          <PillStat label="Type" value={loanTypeLabel[product.loan_type]} />
          <PillStat label="Docs" value={product.docs_level} />
          <PillStat label="Disbursal" value={product.disbursal_speed} />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-wide text-slate-300">
            Ask questions with context
          </p>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="text-slate-100 hover:bg-white/10"
              onClick={() => onAsk?.(product)}
            >
              Ask about product
              <MessageCircle className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              asChild
              className="border border-white/20 bg-white/10 text-slate-100 hover:bg-white/20"
            >
              <Link href="/products" className="flex items-center">
                View details
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-slate-300">{label}</span>
      <span className="text-base font-semibold text-white">{value}</span>
    </div>
  );
}

function PillStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-left">
      <p className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="font-semibold text-white">{value}</p>
    </div>
  );
}
