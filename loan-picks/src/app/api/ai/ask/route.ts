import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/index.mjs";
import { NextResponse } from "next/server";

import { getProductById } from "@/lib/db";
import {
  chatRequestSchema,
  chatResponseSchema,
  type ChatMessage,
} from "@/lib/schemas";

const openaiApiKey = process.env.OPENAI_API_KEY;
const openaiModel = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

const openaiClient = openaiApiKey ? new OpenAI({ apiKey: openaiApiKey }) : null;

function buildProductContext(product: Awaited<ReturnType<typeof getProductById>>) {
  if (!product) return "";
  const faq = product.faq
    .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
    .join("\n");
  return `
Product: ${product.product_name}
Bank: ${product.bank}
Type: ${product.loan_type}
APR: ${product.rate_apr}%
Min income: ₹${product.min_income}
Min credit score: ${product.min_credit_score}
Tenure: ${product.tenure_min_months}-${product.tenure_max_months} months
Processing fee: ${product.processing_fee_pct}%
Prepayment allowed: ${product.prepayment_allowed ? "yes" : "no"}
Disbursal speed: ${product.disbursal_speed}
Docs: ${product.docs_level}
Summary: ${product.summary}
FAQ:
${faq || "No FAQ provided"}`;
}

function buildSystemPrompt(product: NonNullable<Awaited<ReturnType<typeof getProductById>>>) {
  const context = buildProductContext(product);
  return `You are a loan product assistant. Only answer using the product data provided below.
- If the user's question is not answerable with the data, say: "I do not have that detail. Please check with the bank."
- Keep answers concise (2-4 sentences) and cite specific fields when possible.
- Never invent numbers or benefits.

Product data:
${context}`;
}

function fallbackAnswer(
  product: NonNullable<Awaited<ReturnType<typeof getProductById>>>,
  message: string,
) {
  const headline = `${product.product_name} by ${product.bank}`;
  const keyFacts = [
    `APR ${product.rate_apr}%`,
    `Min income ₹${product.min_income}`,
    `Credit score ≥ ${product.min_credit_score}`,
    `Tenure ${product.tenure_min_months}-${product.tenure_max_months} months`,
  ];
  return {
    answer: `Here are the key facts for ${headline}: ${keyFacts.join(
      ", ",
    )}. I could not reach the AI model, but you can ask again or contact the bank for more details.`,
    citations: [
      "rate_apr",
      "min_income",
      "min_credit_score",
      "tenure_min_months",
      "tenure_max_months",
    ],
    source: "fallback",
    echo: message,
  };
}

function mapHistory(history: ChatMessage[]): ChatCompletionMessageParam[] {
  return history.map((msg) => ({
    role: msg.role === "assistant" ? "assistant" : "user",
    content: msg.content,
  }));
}

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = chatRequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { productId, message, history } = parsed.data;
  const product = await getProductById(productId);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  if (!openaiClient) {
    return NextResponse.json(fallbackAnswer(product, message), { status: 200 });
  }

  const timeoutMs = 4000;
  const timeoutPromise = new Promise<null>((resolve, reject) =>
    setTimeout(() => reject(new Error("AI timeout")), timeoutMs),
  );

  try {
    const response = await Promise.race([
      openaiClient.chat.completions.create({
        model: openaiModel,
        messages: [
          { role: "system", content: buildSystemPrompt(product) },
          ...mapHistory(history),
          { role: "user", content: message },
        ],
        temperature: 0.15,
        max_tokens: 120,
      }),
      timeoutPromise,
    ]);

    if (!response || typeof response !== "object" || Array.isArray(response)) {
      throw new Error("AI timeout");
    }

    const answer = response.choices[0]?.message?.content ?? "";
    const result = chatResponseSchema.parse({
      answer,
      citations: [
        "rate_apr",
        "min_income",
        "min_credit_score",
        "tenure_min_months",
        "tenure_max_months",
      ],
    });

    return NextResponse.json({ ...result, source: "openai" });
  } catch (error) {
    console.error("AI call failed", error);
    const safe = fallbackAnswer(product, message);
    return NextResponse.json(
      { ...safe, source: "fallback", note: "Timed out or model unavailable" },
      { status: 200 },
    );
  }
}
