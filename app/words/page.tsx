import { prisma } from "@/lib/db";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export default async function WordsPage() {
  const words = await prisma.word.findMany({
    include: {
      progress: true,
    },
    orderBy: {
      word: "asc",
    },
  });

  const getFamiliarityLabel = (familiarity?: number) => {
    if (familiarity === undefined) return "未学习";
    switch (familiarity) {
      case 0:
        return "陌生";
      case 1:
        return "模糊";
      case 2:
        return "熟悉";
      case 3:
        return "掌握";
      default:
        return "未学习";
    }
  };

  const getFamiliarityColor = (familiarity?: number) => {
    if (familiarity === undefined) return "bg-gray-500/20 text-gray-400";
    switch (familiarity) {
      case 0:
        return "bg-red-500/20 text-red-400";
      case 1:
        return "bg-orange-500/20 text-orange-400";
      case 2:
        return "bg-blue-500/20 text-blue-400";
      case 3:
        return "bg-green-500/20 text-green-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </Link>
          <div className="flex items-center gap-2 text-gray-400">
            <BookOpen className="w-5 h-5" />
            <span>词库总量: {words.length}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-white mb-8">词库浏览</h1>

        <div className="grid gap-4">
          {words.map((word) => {
            const progress = word.progress[0];
            return (
              <div
                key={word.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-2xl font-bold text-white">{word.word}</h3>
                      {word.phonetic && (
                        <span className="text-gray-400">{word.phonetic}</span>
                      )}
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getFamiliarityColor(
                          progress?.familiarity
                        )}`}
                      >
                        {getFamiliarityLabel(progress?.familiarity)}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-3">{word.translation}</p>
                    {word.example && (
                      <div className="space-y-1">
                        <p className="text-gray-400 italic text-sm">{word.example}</p>
                        {word.exampleZh && (
                          <p className="text-gray-500 text-sm">{word.exampleZh}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
