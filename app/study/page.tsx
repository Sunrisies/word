import { prisma } from "@/lib/db";
import StudyClient from "./study-client";

export default async function StudyPage() {
  // 获取待学习的单词（没有进度记录的）
  const newWords = await prisma.word.findMany({
    where: {
      progress: {
        none: {},
      },
    },
    take: 10,
  });

  // 获取需要复习的单词
  const reviewWords = await prisma.word.findMany({
    where: {
      progress: {
        some: {
          nextReviewAt: {
            lte: new Date(),
          },
        },
      },
    },
    include: {
      progress: true,
    },
    take: 10,
  });

  const allWords = [...newWords, ...reviewWords.map(w => ({ ...w, progress: w.progress[0] }))];

  return <StudyClient words={allWords} />;
}
