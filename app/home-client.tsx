"use client";

import Link from "next/link";
import { BookOpen, Brain, BarChart3, Settings, AlertCircle } from "lucide-react";
import { useTheme, themes } from "@/lib/theme";

type PageProps = {
  totalWords: number;
  learnedWords: number;
  wrongCount: number;
};

export default function HomeClient({ totalWords, learnedWords, wrongCount }: PageProps) {
  const { theme } = useTheme();
  const currentTheme = themes[theme];

  const stats = [
    { label: "词库总量", value: totalWords, icon: BookOpen },
    { label: "已掌握", value: learnedWords, icon: Brain },
    { label: "掌握率", value: `${totalWords > 0 ? Math.round((learnedWords / totalWords) * 100) : 0}%`, icon: BarChart3 },
    { label: "错题数", value: wrongCount, icon: AlertCircle },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.from} ${currentTheme.via} ${currentTheme.to}`}>
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            WordFlow
          </h1>
          <Link href="/settings" className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Settings className="w-5 h-5 text-gray-400" />
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">开始你的学习之旅</h2>
          <p className="text-gray-400 text-lg">使用科学的间隔重复算法，高效记忆单词</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/20">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Link href="/study" className="group relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 hover:scale-[1.02] transition-transform duration-300">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">开始学习</h3>
              <p className="text-indigo-100">学习新单词，巩固记忆</p>
            </div>
          </Link>

          <Link href="/wrong" className="group relative overflow-hidden bg-gradient-to-br from-rose-600 to-red-600 rounded-2xl p-8 hover:scale-[1.02] transition-transform duration-300">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4 relative">
                <AlertCircle className="w-6 h-6 text-white" />
                {wrongCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1.5 rounded-full bg-white text-rose-600 text-xs font-bold flex items-center justify-center">
                    {wrongCount > 99 ? "99+" : wrongCount}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">错题本</h3>
              <p className="text-rose-100">集中复习答错的单词</p>
            </div>
          </Link>

          <Link href="/quiz" className="group relative overflow-hidden bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 hover:scale-[1.02] transition-transform duration-300">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">测试模式</h3>
              <p className="text-green-100">英译中/中译英/听写</p>
            </div>
          </Link>

          <Link href="/stats" className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">学习统计</h3>
              <p className="text-gray-400">查看学习曲线和进度</p>
            </div>
          </Link>

          <Link href="/words" className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">词库浏览</h3>
              <p className="text-gray-400">查看所有单词和学习进度</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
