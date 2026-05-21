import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const { wordId } = await request.json();

    if (!wordId) {
      return NextResponse.json({ error: "wordId is required" }, { status: 400 });
    }

    const result = await prisma.wrongRecord.updateMany({
      where: { wordId, resolvedAt: null },
      data: { resolvedAt: new Date() },
    });

    return NextResponse.json({ resolved: result.count });
  } catch (error) {
    console.error("Error resolving wrong records:", error);
    return NextResponse.json({ error: "Failed to resolve records" }, { status: 500 });
  }
}
