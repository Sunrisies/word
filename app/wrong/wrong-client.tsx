"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, AlertCircle, Check, RotateCw } from "lucide-react";

type Item = {
  id: string;
  word: string;
  phonetic: string | null;
  translation: string;
  wrongCount: number;
  lastUserAnswer: string | null;
};

type Props = {
  items: Item[];
  resolvedThisMonth: number;
};

export default function WrongClient({ items, resolvedThisMonth }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleResolve = async (wordId: string) => {
    setResolvingId(wordId);
    setError(null);
    try {
      const res = await fetch("/api/wrong/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wordId }),
      });
      if (!res.ok) throw new Error("resolve failed");
      startTransition(() => router.refresh());
    } catch {
      setError("操作失败,请重试");
    } finally {
      setResolvingId(null);
    }
  };

  const unresolvedCount = items.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-rose-950 to-slate-900">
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
            <AlertCircle className="w-5 h-5" />
            <span>错题本</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">错题本</h1>
            <p className="text-gray-400">
              <span className="text-rose-400 font-semibold">{unresolvedCount}</span>{" "}
              个未掌握 · 本月已掌握{" "}
              <span className="text-green-400 font-semibold">{resolvedThisMonth}</span> 个
            </p>
          </div>
          {unresolvedCount > 0 ? (
            <Link
              href="/quiz?source=wrong"
              className="inline-flex items-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors"
            >
              <RotateCw className="w-4 h-4" />
              再练一遍
            </Link>
          ) : (
            <button
              disabled
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 text-gray-500 rounded-lg cursor-not-allowed"
            >
              <RotateCw className="w-4 h-4" />
              再练一遍
            </button>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300">
            {error}
          </div>
        )}

        {unresolvedCount === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">还没有错题</h2>
            <p className="text-gray-400 mb-8">去测试一下你的单词掌握情况吧</p>
            <Link
              href="/quiz"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              开始测试
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2 flex-wrap">
                      <h3 className="text-2xl font-bold text-white">{item.word}</h3>
                      {item.phonetic && (
                        <span className="text-gray-400">{item.phonetic}</span>
                      )}
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-rose-500/20 text-rose-300">
                        错 {item.wrongCount} 次
                      </span>
                    </div>
                    <p className="text-gray-300 mb-2">{item.translation}</p>
                    {item.lastUserAnswer && (
                      <p className="text-gray-500 text-sm">
                        上次填:&nbsp;
                        <span className="italic">&quot;{item.lastUserAnswer}&quot;</span>
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => handleResolve(item.id)}
                    disabled={resolvingId === item.id || isPending}
                    className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/30 text-green-300 hover:bg-green-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Check className="w-4 h-4" />
                    已掌握
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
