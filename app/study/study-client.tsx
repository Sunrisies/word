"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, ArrowLeft, Check, X, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Word = {
  id: string;
  word: string;
  phonetic: string | null;
  translation: string;
  example: string | null;
  exampleZh: string | null;
};

export default function StudyClient({ words }: { words: Word[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const router = useRouter();

  const currentWord = words[currentIndex];

  const handleNext = async (familiarity: number) => {
    // 提交学习进度
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        wordId: currentWord.id,
        familiarity,
      }),
    });

    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setCompleted(true);
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  if (words.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">暂无待学习单词</h2>
          <p className="text-gray-400 mb-8">所有单词都已学习完成！</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">学习完成！</h2>
          <p className="text-gray-400 mb-8">你已完成 {words.length} 个单词的学习</p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
            <button
              onClick={() => router.refresh()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              继续学习
            </button>
          </div>
        </div>
      </div>
    );
  }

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
          <div className="text-gray-400">
            {currentIndex + 1} / {words.length}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-2xl">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="perspective-1000"
            >
              <div
                className="relative h-96 cursor-pointer"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <motion.div
                  className="w-full h-full"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl p-12 flex flex-col items-center justify-center"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speak(currentWord.word);
                      }}
                      className="absolute top-6 right-6 p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                    >
                      <Volume2 className="w-5 h-5 text-white" />
                    </button>
                    <h2 className="text-6xl font-bold text-white mb-4">
                      {currentWord.word}
                    </h2>
                    {currentWord.phonetic && (
                      <p className="text-xl text-indigo-100">
                        {currentWord.phonetic}
                      </p>
                    )}
                    <p className="text-indigo-100 mt-8">点击查看释义</p>
                  </div>

                  {/* Back */}
                  <div
                    className="absolute inset-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-12 flex flex-col justify-center"
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <h3 className="text-3xl font-bold text-white mb-6">
                      {currentWord.translation}
                    </h3>
                    {currentWord.example && (
                      <div className="space-y-2">
                        <p className="text-gray-300 italic">{currentWord.example}</p>
                        {currentWord.exampleZh && (
                          <p className="text-gray-400 text-sm">{currentWord.exampleZh}</p>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Action Buttons */}
          {isFlipped && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 grid grid-cols-4 gap-4"
            >
              <button
                onClick={() => handleNext(0)}
                className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 hover:bg-red-500/30 transition-colors"
              >
                <X className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm">陌生</span>
              </button>
              <button
                onClick={() => handleNext(1)}
                className="p-4 rounded-xl bg-orange-500/20 border border-orange-500/30 text-orange-300 hover:bg-orange-500/30 transition-colors"
              >
                <span className="text-sm">模糊</span>
              </button>
              <button
                onClick={() => handleNext(2)}
                className="p-4 rounded-xl bg-blue-500/20 border border-blue-500/30 text-blue-300 hover:bg-blue-500/30 transition-colors"
              >
                <span className="text-sm">熟悉</span>
              </button>
              <button
                onClick={() => handleNext(3)}
                className="p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-300 hover:bg-green-500/30 transition-colors"
              >
                <Check className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm">掌握</span>
              </button>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
