import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { applyFilters, getMockProducts } from "./products";
import {
  type LoanProduct,
  type ProductFilter,
  loanProductSchema,
} from "./schemas";

const supabaseUrl =
  process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey =
  process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

const supabaseAdmin: SupabaseClient | null =
  supabaseUrl && supabaseServiceRole
    ? createClient(supabaseUrl, supabaseServiceRole, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

export const isUsingHostedDb = Boolean(supabase);

function normalizeProduct(raw: unknown): LoanProduct | null {
  const parsed = loanProductSchema.safeParse(raw);
  if (!parsed.success) return null;
  return parsed.data;
}

async function fetchHostedProducts(filters: ProductFilter): Promise<LoanProduct[]> {
  if (!supabase) return [];
  let query = supabase.from("products").select("*");

  if (filters.bank) {
    query = query.ilike("bank", `%${filters.bank}%`);
  }
  if (filters.aprMin !== undefined) {
    query = query.gte("rate_apr", filters.aprMin);
  }
  if (filters.aprMax !== undefined) {
    query = query.lte("rate_apr", filters.aprMax);
  }
  if (filters.minIncome !== undefined) {
    query = query.lte("min_income", filters.minIncome);
  }
  if (filters.minCreditScore !== undefined) {
    query = query.lte("min_credit_score", filters.minCreditScore);
  }
  if (filters.limit) {
    query = query.limit(filters.limit);
  }

  const { data, error } = await query;
  if (error || !data) {
    console.warn("Hosted DB fetch failed, falling back to mock data", error);
    return [];
  }
  return data
    .map((item) => normalizeProduct(item))
    .filter((item): item is LoanProduct => Boolean(item));
}

async function fetchHostedProductById(id: string): Promise<LoanProduct | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();
  if (error || !data) {
    console.warn("Hosted DB fetch by id failed", error);
    return null;
  }
  return normalizeProduct(data);
}

export async function getProducts(filters: ProductFilter): Promise<LoanProduct[]> {
  const hostedProducts = await fetchHostedProducts(filters);
  if (hostedProducts.length > 0) {
    return hostedProducts;
  }
  const mock = applyFilters(getMockProducts(), filters);
  return filters.limit ? mock.slice(0, filters.limit) : mock;
}

export async function getProductById(id: string): Promise<LoanProduct | null> {
  const hosted = await fetchHostedProductById(id);
  if (hosted) return hosted;
  return getMockProducts().find((p) => p.id === id) ?? null;
}

export async function seedHostedProducts() {
  if (!supabaseAdmin) {
    return { ok: false, message: "Supabase service role key not configured" };
  }
  const { error } = await supabaseAdmin.from("products").upsert(getMockProducts());
  if (error) {
    return { ok: false, message: error.message };
  }
  return { ok: true, message: "Seeded mock products into hosted database" };
}
