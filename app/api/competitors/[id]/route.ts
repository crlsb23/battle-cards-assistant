import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const competitor = await prisma.competitor.findUnique({
      where: { id: params.id },
    });
    if (!competitor) {
      return NextResponse.json(
        { error: "Competitor not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(competitor);
  } catch (error) {
    console.error("Failed to fetch competitor:", error);
    return NextResponse.json(
      { error: "Failed to fetch competitor" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json();
    const competitor = await prisma.competitor.update({
      where: { id: params.id },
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
    return NextResponse.json(competitor);
  } catch (error) {
    console.error("Failed to update competitor:", error);
    return NextResponse.json(
      { error: "Failed to update competitor" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.competitor.delete({
      where: { id: params.id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete competitor:", error);
    return NextResponse.json(
      { error: "Failed to delete competitor" },
      { status: 500 }
    );
  }
}
