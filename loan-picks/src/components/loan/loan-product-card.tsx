'use client';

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
import { cn } from "@/lib/utils";

type LoanProductCardProps = {
  productName: string;
  bank: string;
  loanType: string;
  apr: number;
  tenureMin: number;
  tenureMax: number;
  minIncome: number;
  creditScore: number;
  processingFee: string | number;
  badges: string[];
  description: string;
  onAskProduct: () => void;
  onViewDetails: () => void;
};

export function LoanProductCard({
  productName,
  bank,
  loanType,
  apr,
  tenureMin,
  tenureMax,
  minIncome,
  creditScore,
  processingFee,
  badges,
  description,
  onAskProduct,
  onViewDetails,
}: LoanProductCardProps) {
  return (
    <Card
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border-white/10 bg-slate-950/80 text-slate-50 shadow-xl shadow-sky-500/5 transition duration-200 ease-out hover:-translate-y-1 hover:border-white/25 hover:shadow-sky-500/20",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_20%_15%,rgba(125,211,252,0.08),transparent_28%),radial-gradient(circle_at_85%_5%,rgba(129,140,248,0.08),transparent_32%)] before:opacity-80",
      )}
    >
      <CardHeader className="pb-4 pr-28">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <CardTitle className="text-xl text-white">{productName}</CardTitle>
            <CardDescription className="text-sm text-slate-300">
              {bank} • {loanType}
            </CardDescription>
          </div>
          <div className="absolute right-4 top-4 flex w-24 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-950/80 px-3 py-2 text-center text-sm text-slate-100 shadow-lg shadow-sky-900/40 ring-1 ring-white/10">
            <span className="text-[10px] uppercase tracking-wide text-slate-300">
              APR
            </span>
            <span className="text-2xl font-semibold text-white">
              {formatPercent(apr)}
            </span>
            <span className="text-[11px] text-slate-300">
              {formatTenure(tenureMin, tenureMax)}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex h-full flex-col gap-4">
        <p className="text-sm leading-relaxed text-slate-200">{description}</p>

        <div className="grid gap-3 rounded-xl bg-slate-900/70 p-3 text-sm text-slate-100 sm:grid-cols-3">
          <Metric label="Min income" value={formatCurrency(minIncome)} />
          <Metric label="Credit score" value={`≥ ${creditScore}`} />
          <Metric label="Processing fee" value={String(processingFee)} />
        </div>

        <div className="flex flex-wrap gap-2">
          {badges.slice(0, 5).map((badge, index) => (
            <Badge
              key={`${productName}-${badge}`}
              variant={index < 2 ? "success" : "secondary"}
              className="text-xs"
            >
              {badge}
            </Badge>
          ))}
        </div>

        <Separator className="border-white/10" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-wide text-slate-300">
            Ask questions with context
          </p>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="text-slate-100 hover:bg-white/10"
              onClick={onAskProduct}
            >
              Ask about product
              <MessageCircle className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              className="border border-white/20 bg-white/10 text-slate-100 hover:bg-white/20"
              onClick={onViewDetails}
              asChild
            >
              <Link href="#">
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

