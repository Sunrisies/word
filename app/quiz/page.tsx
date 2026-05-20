import QuizClient from "./quiz-client";
import { prisma } from "@/lib/db";

export default async function QuizPage() {
  // 获取已学习的单词（有进度记录的）
  const learnedWords = await prisma.word.findMany({
    where: {
      progress: {
        some: {},
      },
    },
    include: {
      progress: true,
    },
    take: 20,
  });

  return <QuizClient words={learnedWords.map(w => ({ ...w, progress: w.progress[0] }))} />;
}
