import { prisma } from "@/lib/db";
import HomeClient from "./home-client";

export default async function HomePage() {
  const totalWords = await prisma.word.count();
  const learnedWords = await prisma.progress.count({
    where: { familiarity: { gte: 2 } },
  });

  return <HomeClient totalWords={totalWords} learnedWords={learnedWords} />;
}
