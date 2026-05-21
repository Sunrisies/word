import QuizClient from "./quiz-client";
import { prisma } from "@/lib/db";

type SearchParams = Promise<{ source?: string }>;

export default async function QuizPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { source } = await searchParams;

  if (source === "wrong") {
    const words = await prisma.word.findMany({
      where: { wrongRecords: { some: { resolvedAt: null } } },
      take: 20,
    });
    return <QuizClient words={words} />;
  }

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
