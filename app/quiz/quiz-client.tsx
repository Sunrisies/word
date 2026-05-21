"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, X, Volume2, RefreshCw } from "lucide-react";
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

type QuizMode = "en-zh" | "zh-en" | "listening";

export default function QuizClient({ words }: { words: Word[] }) {
  const [mode, setMode] = useState<QuizMode | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userInput, setUserInput] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [completed, setCompleted] = useState(false);
  const router = useRouter();

  if (words.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">暂无可测试单词</h2>
          <p className="text-gray-400 mb-8">请先学习一些单词！</p>
          <Link
            href="/study"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            开始学习
          </Link>
        </div>
      </div>
    );
  }

  const currentWord = words[currentIndex];

  const reportWrong = (source: QuizMode, userAnswer: string) => {
    fetch("/api/wrong", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        wordId: currentWord.id,
        source: `quiz-${source}`,
        userAnswer,
      }),
    }).catch(() => {});
  };

  // 生成选项(英译中)
  const generateOptions = () => {
    const options = [currentWord.translation];
    const otherWords = words.filter(w => w.id !== currentWord.id);
    while (options.length < 4 && otherWords.length > 0) {
      const randomIndex = Math.floor(Math.random() * otherWords.length);
      const option = otherWords[randomIndex].translation;
      if (!options.includes(option)) {
        options.push(option);
      }
      otherWords.splice(randomIndex, 1);
    }
    return options.sort(() => Math.random() - 0.5);
  };

  const handleSelectAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentWord.translation) {
      setScore(score + 1);
    } else {
      setWrongCount(wrongCount + 1);
      reportWrong("en-zh", answer);
    }
  };

  const handleSubmitInput = () => {
    setShowResult(true);
    const isCorrect = userInput.trim().toLowerCase() === currentWord.word.toLowerCase();
    if (isCorrect) {
      setScore(score + 1);
    } else {
      setWrongCount(wrongCount + 1);
      reportWrong("zh-en", userInput.trim());
    }
  };

  const handleListeningAnswer = () => {
    setShowResult(true);
    const isCorrect = userInput.trim().toLowerCase() === currentWord.word.toLowerCase();
    if (isCorrect) {
      setScore(score + 1);
    } else {
      setWrongCount(wrongCount + 1);
      reportWrong("listening", userInput.trim());
    }
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setUserInput("");
      setShowResult(false);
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

  // 模式选择界面
  if (!mode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
        <header className="border-b border-white/10 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              返回
            </Link>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-white mb-4 text-center">选择测试模式</h1>
            <p className="text-gray-400 text-center mb-12">共 {words.length} 个单词待测试</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button
                onClick={() => setMode("en-zh")}
                className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🇬🇧</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">英译中</h3>
                  <p className="text-gray-400">看英文选中文</p>
                </div>
              </button>

              <button
                onClick={() => setMode("zh-en")}
                className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🇨🇳</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">中译英</h3>
                  <p className="text-gray-400">看中文写英文</p>
                </div>
              </button>

              <button
                onClick={() => setMode("listening")}
                className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                    <Volume2 className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">听写</h3>
                  <p className="text-gray-400">听发音写单词</p>
                </div>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // 完成界面
  if (completed) {
    const percentage = Math.round((score / words.length) * 100);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl font-bold text-white">{percentage}%</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">测试完成！</h2>
          <p className="text-gray-400 mb-2">正确：{score} / {words.length}</p>
          <p className="text-gray-400 mb-2">正确率：{percentage}%</p>
          {wrongCount > 0 && (
            <p className="text-rose-300 mb-4">本次错 {wrongCount} 题,已加入错题本</p>
          )}
          <div className="flex gap-4 justify-center flex-wrap mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
            {wrongCount > 0 && (
              <>
                <Link
                  href="/wrong"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors"
                >
                  去错题本
                </Link>
                <Link
                  href="/quiz?source=wrong"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  练习所有错题
                </Link>
              </>
            )}
            <button
              onClick={() => {
                setMode(null);
                setCurrentIndex(0);
                setScore(0);
                setWrongCount(0);
                setCompleted(false);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              重新测试
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setMode(null)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </button>
          <div className="text-gray-400">
            {currentIndex + 1} / {words.length} · 得分: {score}
          </div>
        </div>
      </header>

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

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* 英译中模式 */}
              {mode === "en-zh" && (
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
                  <div className="text-center mb-8">
                    <button
                      onClick={() => speak(currentWord.word)}
                      className="mb-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <Volume2 className="w-6 h-6 text-white" />
                    </button>
                    <h2 className="text-5xl font-bold text-white mb-4">{currentWord.word}</h2>
                    {currentWord.phonetic && (
                      <p className="text-xl text-gray-400">{currentWord.phonetic}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {generateOptions().map((option, index) => {
                      const isSelected = selectedAnswer === option;
                      const isCorrect = option === currentWord.translation;
                      const showCorrect = showResult && isCorrect;
                      const showWrong = showResult && isSelected && !isCorrect;

                      return (
                        <button
                          key={index}
                          onClick={() => !showResult && handleSelectAnswer(option)}
                          disabled={showResult}
                          className={`p-4 rounded-xl text-left transition-all ${
                            showCorrect
                              ? "bg-green-500/20 border-2 border-green-500"
                              : showWrong
                              ? "bg-red-500/20 border-2 border-red-500"
                              : "bg-white/5 border border-white/10 hover:bg-white/10"
                          }`}
                        >
                          <span className="text-white text-lg">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 中译英模式 */}
              {mode === "zh-en" && (
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
                  <div className="text-center mb-8">
                    <h2 className="text-5xl font-bold text-white mb-4">{currentWord.translation}</h2>
                    <p className="text-gray-400">请输入对应的英文单词</p>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && !showResult && handleSubmitInput()}
                      disabled={showResult}
                      placeholder="输入英文单词"
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white text-2xl text-center focus:outline-none focus:border-indigo-500"
                    />

                    {showResult && (
                      <div className={`p-4 rounded-xl text-center ${
                        userInput.trim().toLowerCase() === currentWord.word.toLowerCase()
                          ? "bg-green-500/20 border-2 border-green-500"
                          : "bg-red-500/20 border-2 border-red-500"
                      }`}>
                        <p className="text-white text-lg">
                          正确答案：{currentWord.word}
                        </p>
                        {currentWord.phonetic && (
                          <p className="text-gray-300 mt-2">{currentWord.phonetic}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 听写模式 */}
              {mode === "listening" && (
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
                  <div className="text-center mb-8">
                    <button
                      onClick={() => speak(currentWord.word)}
                      className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-6 hover:scale-110 transition-transform"
                    >
                      <Volume2 className="w-12 h-12 text-white" />
                    </button>
                    <p className="text-gray-400">点击播放，听发音写单词</p>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && !showResult && handleListeningAnswer()}
                      disabled={showResult}
                      placeholder="输入你听到的单词"
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white text-2xl text-center focus:outline-none focus:border-purple-500"
                    />

                    {showResult && (
                      <div className={`p-4 rounded-xl text-center ${
                        userInput.trim().toLowerCase() === currentWord.word.toLowerCase()
                          ? "bg-green-500/20 border-2 border-green-500"
                          : "bg-red-500/20 border-2 border-red-500"
                      }`}>
                        <p className="text-white text-lg mb-2">
                          正确答案：{currentWord.word}
                        </p>
                        <p className="text-gray-300">{currentWord.translation}</p>
                        {currentWord.phonetic && (
                          <p className="text-gray-400 mt-2">{currentWord.phonetic}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* 下一题按钮 */}
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center"
            >
              <button
                onClick={handleNext}
                className="px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-lg font-medium"
              >
                {currentIndex < words.length - 1 ? "下一题" : "查看结果"}
              </button>
            </motion.div>
          )}

          {/* 提交按钮（中译英和听写模式） */}
          {!showResult && (mode === "zh-en" || mode === "listening") && (
            <div className="mt-8 text-center">
              <button
                onClick={mode === "zh-en" ? handleSubmitInput : handleListeningAnswer}
                disabled={!userInput.trim()}
                className="px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                提交答案
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
