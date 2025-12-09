'use client';

import { useMemo } from "react";

import { LoanProductCard } from "./loan-product-card";

type LoanProduct = {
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
};

type LoanProductsListProps = {
  products?: LoanProduct[];
};

export function LoanProductsList({ products }: LoanProductsListProps) {
  const items = useMemo(() => products ?? mockProducts, [products]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.slice(0, 5).map((product) => (
        <LoanProductCard
          key={product.productName}
          {...product}
          onAskProduct={() => alert(`Ask about ${product.productName}`)}
          onViewDetails={() => alert(`View details for ${product.productName}`)}
        />
      ))}
    </div>
  );
}

const mockProducts: LoanProduct[] = [
  {
    productName: "Aegis Flexi Personal Plus",
    bank: "Aegis Bank",
    loanType: "Personal",
    apr: 11.2,
    tenureMin: 6,
    tenureMax: 60,
    minIncome: 35000,
    creditScore: 680,
    processingFee: "1.5%",
    badges: [
      "No Prepayment Penalty",
      "Instant Disbursal",
      "Low Docs",
      "Salary ≥ ₹35k",
      "Flexible Tenure",
    ],
    description:
      "Zero-collateral personal loan with zero part-prepayment charges and same-day disbursal for salaried customers.",
  },
  {
    productName: "Zenith Grad Propel",
    bank: "Zenith Federal",
    loanType: "Education",
    apr: 9.5,
    tenureMin: 12,
    tenureMax: 84,
    minIncome: 20000,
    creditScore: 650,
    processingFee: "0.75%",
    badges: [
      "Moratorium",
      "Low Docs",
      "Co-signer Optional",
      "International OK",
    ],
    description:
      "Education loan with 12-month moratorium, low documentation, and flexible co-signer rules for international programs.",
  },
  {
    productName: "Horizon Green Home Saver",
    bank: "Horizon Housing",
    loanType: "Home",
    apr: 8.35,
    tenureMin: 60,
    tenureMax: 360,
    minIncome: 50000,
    creditScore: 720,
    processingFee: "0.5%",
    badges: [
      "Low APR",
      "No Prepayment Penalty",
      "Salary ≥ ₹50k",
      "Credit Score ≥ 720",
      "Low Processing Fee",
    ],
    description:
      "Eco-friendly home loan with rate discount for energy-efficient properties and step-up EMI options.",
  },
  {
    productName: "MetroDrive EV Advantage",
    bank: "Metro Finance",
    loanType: "Vehicle",
    apr: 7.9,
    tenureMin: 12,
    tenureMax: 84,
    minIncome: 28000,
    creditScore: 670,
    processingFee: "0.99%",
    badges: ["EV Ready", "Fast Disbursal", "Low Docs", "Zero Drawdown Fee"],
    description:
      "Vehicle loan optimized for EVs with 48-hour approval, bundled charger financing, and low documentation.",
  },
  {
    productName: "Nova Lite Credit Line",
    bank: "Nova Bank",
    loanType: "Credit Line",
    apr: 15.4,
    tenureMin: 6,
    tenureMax: 48,
    minIncome: 25000,
    creditScore: 640,
    processingFee: "2.25%",
    badges: [
      "Reusable Line",
      "Instant Disbursal",
      "Low Docs",
      "No Annual Fee",
    ],
    description:
      "Reusable credit line with tap-to-withdraw experience, zero drawdown fees, and interest only on utilization.",
  },
];

