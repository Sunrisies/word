import { prisma } from "@/lib/db";
import StatsClient from "./stats-client";
import { startOfDay, subDays } from "date-fns";

export default async function StatsPage() {
  // 获取总体统计
  const totalWords = await prisma.word.count();
  const learnedWords = await prisma.progress.count({
    where: { familiarity: { gte: 2 } },
  });
  const masteredWords = await prisma.progress.count({
    where: { familiarity: 3 },
  });

  // 获取熟悉度分布
  const familiarityStats = await Promise.all([
    prisma.progress.count({ where: { familiarity: 0 } }),
    prisma.progress.count({ where: { familiarity: 1 } }),
    prisma.progress.count({ where: { familiarity: 2 } }),
    prisma.progress.count({ where: { familiarity: 3 } }),
  ]);

  // 获取最近7天的学习记录
  const sevenDaysAgo = startOfDay(subDays(new Date(), 6));
  const studyLogs = await prisma.studyLog.findMany({
    where: {
      date: {
        gte: sevenDaysAgo,
      },
    },
    orderBy: {
      date: "asc",
    },
  });

  // 计算连续学习天数
  const allLogs = await prisma.studyLog.findMany({
    orderBy: {
      date: "desc",
    },
  });

  let streakDays = 0;
  const today = startOfDay(new Date());
  for (let i = 0; i < allLogs.length; i++) {
    const logDate = startOfDay(new Date(allLogs[i].date));
    const expectedDate = startOfDay(subDays(today, i));
    if (logDate.getTime() === expectedDate.getTime()) {
      streakDays++;
    } else {
      break;
    }
  }

  const stats = {
    totalWords,
    learnedWords,
    masteredWords,
    streakDays,
    familiarityDistribution: [
      { name: "陌生", value: familiarityStats[0], color: "#ef4444" },
      { name: "模糊", value: familiarityStats[1], color: "#f97316" },
      { name: "熟悉", value: familiarityStats[2], color: "#3b82f6" },
      { name: "掌握", value: familiarityStats[3], color: "#22c55e" },
    ],
    studyLogs: studyLogs.map(log => ({
      date: log.date.toISOString().split("T")[0],
      newWords: log.newWords,
      reviewWords: log.reviewWords,
      correctRate: log.correctRate,
    })),
  };

  return <StatsClient stats={stats} />;
}
