import { LoanProduct, ProductFilter } from "./schemas";
import { mockProducts } from "./mock-products";

export const loanTypeLabel: Record<LoanProduct["loan_type"], string> = {
  personal: "Personal",
  education: "Education",
  vehicle: "Vehicle",
  home: "Home",
  credit_line: "Credit Line",
  debt_consolidation: "Debt Consolidation",
};

export function deriveBadges(product: LoanProduct): string[] {
  const badges: string[] = [];
  if (product.rate_apr <= 9) badges.push("Low APR");
  if (product.prepayment_allowed) badges.push("No Prepayment Penalty");
  if (product.disbursal_speed === "instant") badges.push("Instant Disbursal");
  if (product.disbursal_speed === "fast") badges.push("Fast Disbursal");
  if (product.docs_level === "low" || product.docs_level === "minimal") {
    badges.push("Low Docs");
  }
  badges.push(`Salary ≥ ₹${Math.round(product.min_income / 1000)}k`);
  badges.push(`Credit Score ≥ ${product.min_credit_score}`);
  if (product.tenure_max_months - product.tenure_min_months >= 48) {
    badges.push("Flexible Tenure");
  }
  if (product.processing_fee_pct <= 1) badges.push("Low Processing Fee");
  return badges.slice(0, 6);
}

export function rankProducts(products: LoanProduct[]): LoanProduct[] {
  return [...products].sort((a, b) => {
    const score = (p: LoanProduct) =>
      (1000 - p.rate_apr * 10) +
      (p.prepayment_allowed ? 30 : 0) +
      (p.disbursal_speed === "instant" ? 40 : p.disbursal_speed === "fast" ? 25 : 10) +
      (90 - Math.min(p.min_credit_score, 900) / 10) +
      (p.tenure_max_months - p.tenure_min_months);
    return score(b) - score(a);
  });
}

export function applyFilters(
  products: LoanProduct[],
  filters: ProductFilter,
): LoanProduct[] {
  return products.filter((product) => {
    if (filters.bank && !product.bank.toLowerCase().includes(filters.bank.toLowerCase())) {
      return false;
    }
    if (filters.aprMin !== undefined && product.rate_apr < filters.aprMin) return false;
    if (filters.aprMax !== undefined && product.rate_apr > filters.aprMax) return false;
    if (filters.minIncome !== undefined && product.min_income > filters.minIncome) {
      return false;
    }
    if (
      filters.minCreditScore !== undefined &&
      product.min_credit_score > filters.minCreditScore
    ) {
      return false;
    }
    return true;
  });
}

export function getMockProducts(filters?: ProductFilter): LoanProduct[] {
  if (!filters) return mockProducts;
  const filtered = applyFilters(mockProducts, filters);
  if (filters.limit) return filtered.slice(0, filters.limit);
  return filtered;
}
