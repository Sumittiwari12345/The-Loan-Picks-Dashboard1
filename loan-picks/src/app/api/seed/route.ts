import { NextResponse } from "next/server";

import { seedHostedProducts } from "@/lib/db";

export async function POST() {
  const result = await seedHostedProducts();
  const status = result.ok ? 200 : 400;
  return NextResponse.json(result, { status });
}
