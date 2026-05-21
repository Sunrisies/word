import { prisma } from "@/lib/db";
import HomeClient from "./home-client";

export default async function HomePage() {
  const [totalWords, learnedWords, wrongCount] = await Promise.all([
    prisma.word.count(),
    prisma.progress.count({ where: { familiarity: { gte: 2 } } }),
    prisma.wrongRecord.count({ where: { resolvedAt: null } }),
  ]);

  return (
    <HomeClient
      totalWords={totalWords}
      learnedWords={learnedWords}
      wrongCount={wrongCount}
    />
  );
}
