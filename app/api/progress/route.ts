import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// SM-2 算法计算下次复习时间
function calculateNextReview(familiarity: number, easeFactor: number, interval: number) {
  let newEaseFactor = easeFactor;
  let newInterval = interval;

  if (familiarity >= 2) {
    // 回答正确
    if (interval === 0) {
      newInterval = 1;
    } else if (interval === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easeFactor);
    }
    newEaseFactor = easeFactor + (0.1 - (3 - familiarity) * (0.08 + (3 - familiarity) * 0.02));
  } else {
    // 回答错误，重置间隔
    newInterval = 0;
    newEaseFactor = Math.max(1.3, easeFactor - 0.2);
  }

  newEaseFactor = Math.max(1.3, Math.min(2.5, newEaseFactor));

  const nextReviewAt = new Date();
  nextReviewAt.setDate(nextReviewAt.getDate() + newInterval);

  return { easeFactor: newEaseFactor, interval: newInterval, nextReviewAt };
}

export async function POST(request: NextRequest) {
  try {
    const { wordId, familiarity } = await request.json();

    // 查找或创建进度记录
    const existingProgress = await prisma.progress.findUnique({
      where: { wordId },
    });

    if (existingProgress) {
      // 更新现有进度
      const { easeFactor, interval, nextReviewAt } = calculateNextReview(
        familiarity,
        existingProgress.easeFactor,
        existingProgress.interval
      );

      const updated = await prisma.progress.update({
        where: { wordId },
        data: {
          familiarity,
          correctCount: familiarity >= 2 ? existingProgress.correctCount + 1 : existingProgress.correctCount,
          wrongCount: familiarity < 2 ? existingProgress.wrongCount + 1 : existingProgress.wrongCount,
          lastReviewedAt: new Date(),
          nextReviewAt,
          easeFactor,
          interval,
        },
      });

      return NextResponse.json(updated);
    } else {
      // 创建新进度
      const { easeFactor, interval, nextReviewAt } = calculateNextReview(familiarity, 2.5, 0);

      const created = await prisma.progress.create({
        data: {
          wordId,
          familiarity,
          correctCount: familiarity >= 2 ? 1 : 0,
          wrongCount: familiarity < 2 ? 1 : 0,
          lastReviewedAt: new Date(),
          nextReviewAt,
          easeFactor,
          interval,
        },
      });

      return NextResponse.json(created);
    }
  } catch (error) {
    console.error("Error updating progress:", error);
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 });
  }
}
