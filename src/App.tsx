import { useState } from "react";
import DetectiveGame from "./components/DetectiveGame";
import JournalView from "./components/JournalView";
import TeacherAnalytics from "./components/TeacherAnalytics";
import { Shield, BookOpen, Users, Sparkles } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"game" | "journal" | "teacher">("game");
  
  // Track user session score so it feeds into the teacher dashboard
  const [userScore, setUserScore] = useState<{
    name: string;
    privacy: number;
    copyright: number;
    etiquette: number;
  } | null>(null);

  const handleScoreUpdate = (data: { name: string; privacy: number; copyright: number; etiquette: number } | null) => {
    setUserScore(data);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans selection:bg-teal-500/30 selection:text-teal-200">
      
      {/* HEADER BAR */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 py-4 md:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-indigo-950/40">
              <Shield className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base md:text-lg font-black tracking-tight text-white leading-none">사이버 공간의 정보 윤리 수사대</h1>
                <span className="text-[9px] font-bold bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/20">5학년</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-mono">Digital Detective Academy</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab("game")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === "game"
                  ? "bg-slate-800 text-white shadow-inner font-black text-teal-400"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>[메인] 수사본부</span>
            </button>
            <button
              onClick={() => setActiveTab("journal")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === "journal"
                  ? "bg-slate-800 text-white shadow-inner font-black text-teal-400"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>디자인 저널</span>
            </button>
            <button
              onClick={() => setActiveTab("teacher")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === "teacher"
                  ? "bg-slate-800 text-white shadow-inner font-black text-teal-400"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>교사 지원 & AI</span>
            </button>
          </nav>
        </div>
      </header>

      {/* CORE FRAME */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-8 md:px-8 focus-mode-container">
        
        {/* Toggle displays */}
        <div className="relative">
          {activeTab === "game" && (
            <div className="animate-fadeIn">
              <DetectiveGame onScoreUpdate={handleScoreUpdate} />
            </div>
          )}

          {activeTab === "journal" && (
            <div className="animate-fadeIn">
              <JournalView />
            </div>
          )}

          {activeTab === "teacher" && (
            <div className="animate-fadeIn">
              <TeacherAnalytics userScore={userScore} />
            </div>
          )}
        </div>
      </main>

      {/* FOOTER RAILS */}
      <footer className="border-t border-slate-900 py-6 px-4 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            © 2026 사이버 공간의 정보 윤리 수사대. All Rights Reserved.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] bg-slate-900 px-2 py-1 rounded font-mono border border-slate-800 text-slate-400">
              Target Framework: Vite + React 18+
            </span>
            <span className="flex items-center gap-0.5 text-blue-400 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" /> Google AI Studio Integration
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
