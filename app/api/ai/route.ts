import { NextResponse } from "next/server";
import { queryBattleCards } from "@/lib/ai";

export async function POST(request: Request) {
  try {
    const { question } = await request.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json(
        { error: "Question is required" },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY not configured. Add it to your .env file." },
        { status: 500 }
      );
    }

    const response = await queryBattleCards(question);
    return NextResponse.json({ response });
  } catch (error) {
    console.error("AI query failed:", error);
    return NextResponse.json(
      { error: "Failed to process AI query" },
      { status: 500 }
    );
  }
}
