import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const competitors = await prisma.competitor.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return NextResponse.json(competitors);
  } catch (error) {
    console.error("Failed to fetch competitors:", error);
    return NextResponse.json(
      { error: "Failed to fetch competitors" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const competitor = await prisma.competitor.create({
      data: {
        name: data.name,
        website: data.website,
        description: data.description,
        strengths: data.strengths,
        weaknesses: data.weaknesses,
        objections: data.objections,
        talkTracks: data.talkTracks,
        pricing: data.pricing,
        notes: data.notes,
      },
    });
    return NextResponse.json(competitor, { status: 201 });
  } catch (error) {
    console.error("Failed to create competitor:", error);
    return NextResponse.json(
      { error: "Failed to create competitor" },
      { status: 500 }
    );
  }
}
