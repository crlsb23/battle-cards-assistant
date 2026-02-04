import Anthropic from "@anthropic-ai/sdk";
import { prisma } from "./db";

const anthropic = new Anthropic();

export async function queryBattleCards(question: string): Promise<string> {
  // Fetch all competitors to provide context
  const competitors = await prisma.competitor.findMany();

  if (competitors.length === 0) {
    return "No competitors in the database yet. Add some competitors first!";
  }

  const context = competitors
    .map((c) => {
      return `
## ${c.name}
${c.website ? `Website: ${c.website}` : ""}
${c.description ? `Description: ${c.description}` : ""}
${c.strengths ? `Strengths: ${c.strengths}` : ""}
${c.weaknesses ? `Weaknesses: ${c.weaknesses}` : ""}
${c.objections ? `Common Objections & Responses: ${c.objections}` : ""}
${c.talkTracks ? `Talk Tracks: ${c.talkTracks}` : ""}
${c.pricing ? `Pricing: ${c.pricing}` : ""}
${c.notes ? `Notes: ${c.notes}` : ""}
`.trim();
    })
    .join("\n\n---\n\n");

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `You are a sales battle card assistant. Use the following competitor information to answer questions and provide sales guidance.

COMPETITOR BATTLE CARDS:
${context}

---

QUESTION: ${question}

Provide a helpful, actionable response for a sales rep. Be specific and reference the battle card data when relevant.`,
      },
    ],
  });

  const textBlock = message.content.find((block) => block.type === "text");
  return textBlock ? textBlock.text : "Unable to generate response.";
}
