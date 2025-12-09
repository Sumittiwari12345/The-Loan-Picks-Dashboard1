import { z } from "zod";

export const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const loanProductSchema = z.object({
  id: z.string().uuid(),
  product_name: z.string(),
  bank: z.string(),
  loan_type: z.enum([
    "personal",
    "education",
    "vehicle",
    "home",
    "credit_line",
    "debt_consolidation",
  ]),
  rate_apr: z.number(),
  min_income: z.number(),
  min_credit_score: z.number(),
  tenure_min_months: z.number(),
  tenure_max_months: z.number(),
  processing_fee_pct: z.number().default(0),
  prepayment_allowed: z.boolean().default(true),
  disbursal_speed: z.string().default("standard"),
  docs_level: z.string().default("standard"),
  summary: z.string(),
  faq: z.array(faqSchema).default([]),
  terms: z.record(z.string(), z.unknown()).default({}),
});

export type LoanProduct = z.infer<typeof loanProductSchema>;

export const productFilterSchema = z.object({
  bank: z.string().optional(),
  aprMin: z.number().optional(),
  aprMax: z.number().optional(),
  minIncome: z.number().optional(),
  minCreditScore: z.number().optional(),
  limit: z.number().optional(),
});

export type ProductFilter = z.infer<typeof productFilterSchema>;

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const chatRequestSchema = z.object({
  productId: z.string().uuid(),
  message: z.string().min(1, "Question is required"),
  history: z.array(chatMessageSchema).max(20),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const chatResponseSchema = z.object({
  answer: z.string(),
  citations: z.array(z.string()).optional(),
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;
