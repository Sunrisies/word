import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const VALID_SOURCES = ["quiz-en-zh", "quiz-zh-en", "quiz-listening"];

export async function POST(request: NextRequest) {
  try {
    const { wordId, source, userAnswer } = await request.json();

    if (!wordId || !VALID_SOURCES.includes(source)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const record = await prisma.wrongRecord.create({
      data: {
        wordId,
        source,
        userAnswer: userAnswer ?? null,
      },
    });

    return NextResponse.json(record);
  } catch (error) {
    console.error("Error creating wrong record:", error);
    return NextResponse.json({ error: "Failed to create record" }, { status: 500 });
  }
}
