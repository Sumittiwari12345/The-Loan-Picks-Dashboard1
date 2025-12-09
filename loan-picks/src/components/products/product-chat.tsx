"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, SendHorizonal } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency, formatPercent, formatTenure } from "@/lib/formatters";
import { deriveBadges, loanTypeLabel } from "@/lib/products";
import type { ChatMessage, LoanProduct } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type Props = {
  product: LoanProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProductChat({ product, open, onOpenChange }: Props) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const quickReplies = useMemo(
    () => [
      "What are the fees and prepayment rules?",
      "Who is eligible and what documents are needed?",
      "How fast is disbursal and are top-ups allowed?",
    ],
    [],
  );

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    const handler = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    setIsMobile(mql.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    setMessages([]);
    setInput("");
  }, [product?.id]);

  const badges = useMemo(() => (product ? deriveBadges(product) : []), [product]);

  const sendMessage = async (override?: string) => {
    if (!product || loading) return;
    const content = (override ?? input).trim();
    if (!content) return;
    const userMessage: ChatMessage = { role: "user", content };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          message: content,
          history: messages,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error ?? "Unable to fetch answer");
      }
      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.answer,
      };
      setMessages([...history, assistantMessage]);
      if (data.source === "fallback") {
        toast.warning("Using grounded fallback answer (no AI key set).");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      void sendMessage();
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={isMobile ? "bottom" : "right"}
        className="h-[90vh] overflow-hidden border-white/10 bg-slate-950/95 text-slate-50 sm:h-screen"
      >
        {product ? (
          <div className="flex h-full flex-col gap-4">
            <SheetHeader className="space-y-2">
              <SheetTitle className="flex flex-col text-white">
                <span className="text-xs uppercase tracking-wide text-slate-300">
                  Ask about
                </span>
                {product.product_name}
              </SheetTitle>
              <SheetDescription className="text-sm text-slate-200">
                {product.bank} • {loanTypeLabel[product.loan_type]} •{" "}
                {formatPercent(product.rate_apr)} APR •{" "}
                {formatTenure(product.tenure_min_months, product.tenure_max_months)}
              </SheetDescription>
              <div className="flex flex-wrap gap-2">
                {badges.slice(0, 5).map((badge) => (
                  <Badge
                    key={`${product.id}-badge-${badge}`}
                    className="border-white/10 bg-white/10 text-white"
                  >
                    {badge}
                  </Badge>
                ))}
              </div>
              <Card className="border-white/10 bg-white/5 p-3 text-sm text-slate-100">
                <div className="flex flex-wrap gap-3">
                  <Fact label="Min income" value={formatCurrency(product.min_income)} />
                  <Fact label="Credit score" value={`≥ ${product.min_credit_score}`} />
                  <Fact
                    label="Processing fee"
                    value={`${product.processing_fee_pct}%`}
                  />
                  <Fact label="Disbursal" value={product.disbursal_speed} />
                </div>
              </Card>
              <div className="flex flex-wrap gap-2 text-xs text-slate-200">
                {quickReplies.map((prompt) => (
                  <Button
                    key={prompt}
                    size="sm"
                    variant="secondary"
                    className="border border-white/15 bg-white/10 text-slate-50 hover:bg-white/20"
                    onClick={() => void sendMessage(prompt)}
                    disabled={loading}
                  >
                    {prompt}
                  </Button>
                ))}
              </div>
            </SheetHeader>
            <ScrollArea className="flex-1 rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="flex flex-col gap-3">
                {messages.length === 0 && (
                  <div className="rounded-md bg-white/5 p-3 text-sm text-slate-200">
                    Ask specifics about this product. Use the quick prompts above or ask
                    about fees, eligibility, or documentation.
                  </div>
                )}
                {messages.map((message, idx) => (
                  <div
                    key={`${message.role}-${idx}-${product.id}`}
                    className={cn(
                      "max-w-[88%] rounded-xl px-3 py-2 text-sm",
                      message.role === "user"
                        ? "ml-auto bg-sky-500/20 text-white"
                        : "bg-white/10 text-slate-50",
                    )}
                  >
                    <div className="text-[11px] uppercase tracking-wide text-slate-300">
                      {message.role === "user" ? "You" : "Assistant"}
                    </div>
                    <div className="whitespace-pre-wrap leading-relaxed">
                      {message.content}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="space-y-2 rounded-lg border border-white/10 bg-slate-900/80 p-3">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask about fees, eligibility, prepayment, or timelines..."
                className="bg-slate-950 text-slate-50"
                disabled={loading}
              />
              <div className="flex items-center justify-between text-xs text-slate-400">
                <p>Grounded answers using product facts. Ctrl/Cmd + Enter to send.</p>
                <Button
                  size="sm"
                  className="bg-sky-500 text-white hover:bg-sky-400"
                  onClick={() => void sendMessage()}
                  disabled={loading || !input.trim()}
                >
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <SendHorizonal className="mr-2 h-4 w-4" />
                  )}
                  Send
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center text-slate-200">
            Select a product to start chatting.
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}
