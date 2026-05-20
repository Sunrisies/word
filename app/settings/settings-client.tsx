"use client";

import { useState } from "react";
import { ArrowLeft, Save, Trash2, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme, themes, Theme } from "@/lib/theme";

type Settings = {
  id: string;
  dailyNewWords: number;
  dailyReviewWords: number;
  voiceType: string;
  autoPlayVoice: boolean;
  showPhonetic: boolean;
};

export default function SettingsClient({ initialSettings }: { initialSettings: Settings }) {
  const [settings, setSettings] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [resetting, setResetting] = useState(false);
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error("Failed to save settings:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm("确定要重置所有学习进度吗？此操作不可恢复！")) return;

    setResetting(true);
    try {
      await fetch("/api/settings", {
        method: "DELETE",
      });
      alert("学习进度已重置");
      router.refresh();
    } catch (error) {
      console.error("Failed to reset:", error);
      alert("重置失败");
    } finally {
      setResetting(false);
    }
  };

  const currentTheme = themes[theme];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.from} ${currentTheme.via} ${currentTheme.to}`}>
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </Link>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                已保存
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {saving ? "保存中..." : "保存设置"}
              </>
            )}
          </button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-12">设置</h1>

        <div className="space-y-8">
          {/* 主题选择 */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6">主题颜色</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {(Object.keys(themes) as Theme[]).map((themeKey) => {
                const t = themes[themeKey];
                const isActive = theme === themeKey;
                return (
                  <button
                    key={themeKey}
                    onClick={() => setTheme(themeKey)}
                    className={`relative p-6 rounded-xl border-2 transition-all ${
                      isActive
                        ? "border-white bg-white/10 scale-105"
                        : "border-white/20 hover:border-white/40 hover:bg-white/5"
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-2">{t.emoji}</div>
                      <p className="text-white font-medium">{t.name}</p>
                    </div>
                    {isActive && (
                      <div className="absolute top-2 right-2">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 学习目标 */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6">学习目标</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">每日新词数量</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={settings.dailyNewWords}
                  onChange={(e) =>
                    setSettings({ ...settings, dailyNewWords: parseInt(e.target.value) || 20 })
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">每日复习数量</label>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={settings.dailyReviewWords}
                  onChange={(e) =>
                    setSettings({ ...settings, dailyReviewWords: parseInt(e.target.value) || 50 })
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* 发音设置 */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6">发音设置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">发音类型</label>
                <select
                  value={settings.voiceType}
                  onChange={(e) => setSettings({ ...settings, voiceType: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="en-US">美式英语</option>
                  <option value="en-GB">英式英语</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-gray-300">自动播放发音</label>
                <button
                  onClick={() => setSettings({ ...settings, autoPlayVoice: !settings.autoPlayVoice })}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    settings.autoPlayVoice ? "bg-indigo-600" : "bg-gray-600"
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      settings.autoPlayVoice ? "translate-x-6" : ""
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-gray-300">显示音标</label>
                <button
                  onClick={() => setSettings({ ...settings, showPhonetic: !settings.showPhonetic })}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    settings.showPhonetic ? "bg-indigo-600" : "bg-gray-600"
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      settings.showPhonetic ? "translate-x-6" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* 危险区域 */}
          <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-red-400 mb-4">危险区域</h2>
            <p className="text-gray-300 mb-4">重置所有学习进度，包括单词记忆、测试记录等。此操作不可恢复！</p>
            <button
              onClick={handleReset}
              disabled={resetting}
              className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              {resetting ? "重置中..." : "重置学习进度"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
