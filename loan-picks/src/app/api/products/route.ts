import { NextResponse } from "next/server";

import { getProducts, isUsingHostedDb } from "@/lib/db";
import { productFilterSchema } from "@/lib/schemas";

const parseNumber = (value: string | null) => {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

function parseFilters(url: URL) {
  return {
    bank: url.searchParams.get("bank") ?? undefined,
    aprMin: parseNumber(url.searchParams.get("aprMin")),
    aprMax: parseNumber(url.searchParams.get("aprMax")),
    minIncome: parseNumber(url.searchParams.get("minIncome")),
    minCreditScore: parseNumber(url.searchParams.get("minCreditScore")),
    limit: parseNumber(url.searchParams.get("limit")),
  };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = productFilterSchema.safeParse(parseFilters(url));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid filters", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const products = await getProducts(parsed.data);
  return NextResponse.json({
    source: isUsingHostedDb ? "hosted-db" : "mock",
    products,
    count: products.length,
  });
}
