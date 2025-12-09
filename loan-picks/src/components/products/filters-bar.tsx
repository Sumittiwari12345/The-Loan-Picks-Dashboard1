'use client';

import { XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export type FilterState = {
  bank: string;
  aprRange: [number, number];
  minIncome: number;
  minCreditScore: number;
};

type Props = {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
};

export function FiltersBar({ filters, onChange, onReset }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-sky-500/5">
      <div className="grid gap-4 md:grid-cols-4">
        <div className="space-y-2">
          <Label className="text-slate-200">Bank</Label>
          <Input
            placeholder="Search bank or lender"
            value={filters.bank}
            onChange={(e) => onChange({ ...filters, bank: e.target.value })}
            className="bg-slate-950 text-slate-50"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-slate-200">APR range</Label>
          <Slider
            min={6}
            max={24}
            step={0.25}
            value={[filters.aprRange[0], filters.aprRange[1]]}
            onValueChange={([min, max]) =>
              onChange({ ...filters, aprRange: [min, max] })
            }
          />
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{filters.aprRange[0].toFixed(2)}%</span>
            <span>{filters.aprRange[1].toFixed(2)}%</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-slate-200">Your monthly income</Label>
          <Input
            type="number"
            min={0}
            step={5000}
            value={filters.minIncome}
            onChange={(e) =>
              onChange({ ...filters, minIncome: Number(e.target.value) })
            }
            className="bg-slate-950 text-slate-50"
          />
          <div className="flex flex-wrap gap-2 text-xs text-slate-400">
            {[25000, 40000, 60000].map((preset) => (
              <Badge
                key={preset}
                className={cn(
                  "cursor-pointer border-white/10 bg-white/10 hover:bg-white/20",
                  filters.minIncome === preset && "border-sky-400/50 bg-sky-500/20",
                )}
                onClick={() => onChange({ ...filters, minIncome: preset })}
              >
                ₹{preset.toLocaleString("en-IN")}
              </Badge>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-slate-200">Your credit score</Label>
          <Input
            type="number"
            min={300}
            max={900}
            step={10}
            value={filters.minCreditScore}
            onChange={(e) =>
              onChange({ ...filters, minCreditScore: Number(e.target.value) })
            }
            className="bg-slate-950 text-slate-50"
          />
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-200 hover:bg-white/10"
              onClick={onReset}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
