import { prisma } from "@/lib/db";
import WrongClient from "./wrong-client";
import { startOfMonth } from "date-fns";

export default async function WrongPage() {
  const wordsWithWrong = await prisma.word.findMany({
    where: {
      wrongRecords: { some: { resolvedAt: null } },
    },
    include: {
      wrongRecords: {
        where: { resolvedAt: null },
        orderBy: { attemptedAt: "desc" },
      },
    },
    orderBy: { word: "asc" },
  });

  const resolvedThisMonth = await prisma.wrongRecord.count({
    where: {
      resolvedAt: { gte: startOfMonth(new Date()) },
    },
  });

  const items = wordsWithWrong.map((w) => ({
    id: w.id,
    word: w.word,
    phonetic: w.phonetic,
    translation: w.translation,
    wrongCount: w.wrongRecords.length,
    lastUserAnswer: w.wrongRecords[0]?.userAnswer ?? null,
  }));

  return <WrongClient items={items} resolvedThisMonth={resolvedThisMonth} />;
}
