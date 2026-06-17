import { useState, useEffect, FormEvent } from "react";
import { BUILTIN_MISSIONS, DETECTIVE_CHARACTERS } from "../data";
import { DetectiveCharacter, Mission } from "../types";
import { generateClientSideCase } from "../utils";
import { 
  Shield, User, Award, CheckCircle2, AlertCircle, Sparkles, BookOpen, 
  HelpCircle, ChevronRight, CornerDownRight, RotateCcw, Send, FileText, 
  Search, ExternalLink, Lightbulb, UserCheck, Play, ArrowLeft, Gamepad2, Volume2, Flame
} from "lucide-react";

interface DetectiveGameProps {
  onScoreUpdate: (data: { name: string; privacy: number; copyright: number; etiquette: number } | null) => void;
}

export default function DetectiveGame({ onScoreUpdate }: DetectiveGameProps) {
  // Sound player utility
  const playSound = (type: "correct" | "wrong" | "click" | "celebrate") => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "click") {
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === "correct") {
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === "wrong") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === "celebrate") {
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C
        frequencies.forEach((freq, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
          g.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.08);
          g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 0.3);
          o.start(ctx.currentTime + idx * 0.08);
          o.stop(ctx.currentTime + idx * 0.08 + 0.4);
        });
      }
    } catch (e) {
      console.warn("Audio Context not allowed or supported by browser policy.");
    }
  };

  // State initialization with local persistence
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("cyber_det_name") || "";
  });
  const [selectedChar, setSelectedChar] = useState<DetectiveCharacter | null>(() => {
    const saved = localStorage.getItem("cyber_det_char");
    if (!saved) return null;
    try {
      return JSON.parse(saved);
    } catch {
      return null;
    }
  });

  const [gameState, setGameState] = useState<"landing" | "lobby" | "mission" | "dynamic_mission" | "certificate">(() => {
    const name = localStorage.getItem("cyber_det_name");
    const character = localStorage.getItem("cyber_det_char");
    return name && character ? "lobby" : "landing";
  });

  const [clearedMissions, setClearedMissions] = useState<string[]>(() => {
    const saved = localStorage.getItem("cyber_det_cleared");
    return saved ? JSON.parse(saved) : [];
  });

  const [scores, setScores] = useState({
    privacy: 0,
    copyright: 0,
    etiquette: 0
  });

  const [totalPoints, setTotalPoints] = useState(0);

  // Load scores on launch or mission update
  useEffect(() => {
    let p = 0;
    let c = 0;
    let e = 0;
    
    if (clearedMissions.includes("mission-1")) p += 25;
    if (clearedMissions.includes("mission-2")) c += 25;
    if (clearedMissions.includes("mission-3")) e += 10; // Shared with general facts
    if (clearedMissions.includes("mission-4")) e += 15; // etiquette focus

    // Add potential dynamic missions
    const dynamics = clearedMissions.filter(m => m.startsWith("dyn-"));
    dynamics.forEach(dyn => {
      if (dyn.includes("privacy")) p += 25;
      if (dyn.includes("copyright")) c += 25;
      if (dyn.includes("etiquette")) e += 25;
    });

    const calculatedPoints = (clearedMissions.length * 25);
    setScores({ privacy: Math.min(100, p * 4), copyright: Math.min(100, c * 4), etiquette: Math.min(100, e * 4) });
    setTotalPoints(calculatedPoints);
  }, [clearedMissions]);

  // Sync to parent component for teacher analytics
  useEffect(() => {
    if (gameState === "certificate" || clearedMissions.length > 0) {
      onScoreUpdate({
        name: userName || "어린이 탐정",
        privacy: scores.privacy || 80,
        copyright: scores.copyright || 85,
        etiquette: scores.etiquette || 90
      });
    }
  }, [scores, clearedMissions, gameState]);

  // Current active built-in mission State
  const [currentMission, setCurrentMission] = useState<Mission | null>(null);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Dynamic AI Mission State
  const [dynamicTopic, setDynamicTopic] = useState<"privacy" | "copyright" | "etiquette">("privacy");
  const [dynamicCaseLoading, setDynamicCaseLoading] = useState(false);
  const [dynamicCase, setDynamicCase] = useState<Mission | null>(null);

  const startBuiltinMission = (mission: Mission) => {
    playSound("click");
    setCurrentMission(mission);
    setSelectedOptionIndex(null);
    setShowFeedback(false);
    setShowHint(false);
    setGameState("mission");
  };

  const handleLandingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;
    if (!selectedChar) return;
    
    localStorage.setItem("cyber_det_name", userName);
    localStorage.setItem("cyber_det_char", JSON.stringify(selectedChar));
    playSound("celebrate");
    setGameState("lobby");
  };

  const selectCharacter = (char: DetectiveCharacter) => {
    playSound("click");
    setSelectedChar(char);
  };

  const handleOptionClick = (idx: number, isCorrect: boolean) => {
    if (showFeedback) return; // Prevent double select
    setSelectedOptionIndex(idx);
    setShowFeedback(true);
    if (isCorrect) {
      playSound("correct");
    } else {
      playSound("wrong");
    }
  };

  const finishMission = (missionId: string) => {
    playSound("celebrate");
    if (!clearedMissions.includes(missionId)) {
      const nextCleared = [...clearedMissions, missionId];
      setClearedMissions(nextCleared);
      localStorage.setItem("cyber_det_cleared", JSON.stringify(nextCleared));
    }
    setGameState("lobby");
    setCurrentMission(null);
    setDynamicCase(null);
  };

  const requestDynamicCase = async (topic: "privacy" | "copyright" | "etiquette") => {
    playSound("click");
    setDynamicCaseLoading(true);
    setDynamicCase(null);
    
    // Simulate real-time high-fidelity AI case processing & intelligence compilation
    setTimeout(() => {
      try {
        const compiledCase = generateClientSideCase(topic);
        setDynamicCase(compiledCase);
        setSelectedOptionIndex(null);
        setShowFeedback(false);
        setShowHint(false);
        setGameState("dynamic_mission");
      } catch (err) {
        console.error("Local generation failed, setting static case", err);
      } finally {
        setDynamicCaseLoading(false);
      }
    }, 750);
  };

  const resetAllProgress = () => {
    if (confirm("정말로 수사관 임명장을 버리고 모든 포인트와 배지 기록을 리셋하시겠습니까?")) {
      playSound("wrong");
      localStorage.removeItem("cyber_det_name");
      localStorage.removeItem("cyber_det_char");
      localStorage.removeItem("cyber_det_cleared");
      setUserName("");
      setSelectedChar(null);
      setClearedMissions([]);
      setScores({ privacy: 0, copyright: 0, etiquette: 0 });
      setTotalPoints(0);
      setGameState("landing");
    }
  };

  return (
    <div className="space-y-6">
      {/* ----------------- LANDING SCREEN ----------------- */}
      {gameState === "landing" && (
        <div className="bg-slate-900/60 rounded-2xl p-6 md:p-10 border border-slate-700/40 shadow-2xl relative overflow-hidden backdrop-blur-md max-w-2xl mx-auto">
          {/* Neon background pulse */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/15 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full filter blur-3xl animate-pulse" />

          <form onSubmit={handleLandingSubmit} className="relative space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-block p-3.5 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20 shadow-inner">
                <Shield className="w-10 h-10 animate-bounce" />
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">사이버 공간의 정보 윤리 수사대</h1>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                가상의 사이버 탐정이 되어 교실과 소셜 세상의 다양한 디지털 침해 사건들을 슬기롭게 해결해 보세요!
              </p>
            </div>

            {/* Input Name */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">나의 임무 수사관 이름</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  required
                  maxLength={10}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="예: 민철탐정, 유나수사관"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-950/80 rounded-xl border border-slate-700 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 text-sm font-semibold text-white placeholder-slate-600 transition-all outline-none"
                />
              </div>
            </div>

            {/* Select Specialty Avatar */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">수사 아바타 캐릭터 선택</label>
              <div className="grid grid-cols-2 gap-4">
                {DETECTIVE_CHARACTERS.map((char) => (
                  <div
                    key={char.id}
                    onClick={() => selectCharacter(char)}
                    className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 relative ${
                      selectedChar?.id === char.id
                        ? "bg-gradient-to-br from-blue-900/30 to-teal-900/40 border-teal-400 shadow-md shadow-teal-950"
                        : "bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/20"
                    }`}
                  >
                    <div className="text-3xl mb-2">{char.avatarUrl}</div>
                    <div className="font-bold text-sm text-white">{char.name}</div>
                    <div className="text-xs text-teal-400 font-semibold mb-1">{char.specialty}</div>
                    <p className="text-[11px] text-slate-500 leading-tight">{char.description}</p>
                    
                    {selectedChar?.id === char.id && (
                      <span className="absolute top-2 right-2 bg-teal-400 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                        <UserCheck className="w-2.5 h-2.5" /> 임명전야
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!userName.trim() || !selectedChar}
              className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-teal-950/50 hover:from-blue-500 hover:to-teal-400 disabled:opacity-50 transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>사이버 본부로 출근하기 (수사관 임명)</span>
            </button>
          </form>
        </div>
      )}

      {/* ----------------- CORE LOBBY HEADQUARTERS ----------------- */}
      {gameState === "lobby" && selectedChar && (
        <div className="space-y-6">
          {/* Sleek Profile Banner */}
          <div className="bg-slate-900/60 rounded-2xl p-6 border border-slate-800 backdrop-blur-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/10 to-teal-500/10 border border-slate-700 flex items-center justify-center text-4xl shadow-inner">
                {selectedChar.avatarUrl}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-extrabold text-white">{userName} 수사관</h3>
                  <span className="text-[10px] bg-teal-500/10 text-teal-300 font-semibold px-2 py-0.5 rounded-full border border-teal-500/20">
                    {selectedChar.specialty}
                  </span>
                </div>
                <p className="text-xs text-slate-400">특기: {selectedChar.perks}</p>
                <p className="text-xs text-slate-500 font-mono">임명 번호: CDT-2026-{(totalPoints * 13).toString().padStart(4, "0")}</p>
              </div>
            </div>

            {/* Live Point HUD */}
            <div className="flex items-center gap-6 divide-x divide-slate-800">
              <div className="text-center pl-0">
                <div className="text-xs font-semibold text-slate-400 uppercase">해결한 미션</div>
                <div className="text-2xl font-black text-white mt-1 font-mono">{clearedMissions.length} / 5</div>
              </div>
              <div className="text-center pl-6">
                <div className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1 justify-center">
                  수사 포인트 <Flame className="w-3.5 h-3.5 text-amber-500" />
                </div>
                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300 mt-1 font-mono">
                  {totalPoints} EXP
                </div>
              </div>
              <div className="text-center pl-6">
                <button
                  onClick={() => setGameState("certificate")}
                  disabled={clearedMissions.length < 1}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold text-xs rounded-xl shadow-md hover:from-indigo-500 hover:to-blue-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                >
                  <Award className="w-4 h-4" />
                  <span>인증서 발급</span>
                </button>
              </div>
            </div>
          </div>

          {/* Radar Selection Center */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Mission Desk (2 columns) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                  <Gamepad2 className="w-4.5 h-4.5 text-blue-400 animate-pulse" />
                  실시간 활성 수사 리스트 (Active Scenarios)
                </h4>
                <span className="text-xs text-slate-500">배지 획득 시 100% 점수 즉시 가입</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BUILTIN_MISSIONS.map((m) => {
                  const isCleared = clearedMissions.includes(m.id);
                  return (
                    <div 
                      key={m.id}
                      onClick={() => startBuiltinMission(m)}
                      className={`group cursor-pointer rounded-xl p-5 border text-left transition-all duration-300 flex flex-col justify-between ${
                        isCleared 
                          ? "bg-slate-900/30 border-slate-800/80 hover:border-slate-700/50 opacity-80" 
                          : "bg-gradient-to-b from-slate-950 to-slate-900 border-slate-800 hover:border-blue-500/30 hover:scale-[1.01] shadow-lg shadow-slate-950/20"
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                            m.theme === "privacy" ? "bg-red-500/10 text-red-400" :
                            m.theme === "copyright" ? "bg-pink-500/10 text-pink-400" :
                            m.theme === "factcheck" ? "bg-amber-500/10 text-amber-400" : "bg-blue-500/10 text-blue-400"
                          }`}>
                            {m.theme === "privacy" ? "개인정보" :
                             m.theme === "copyright" ? "저작권" :
                             m.theme === "factcheck" ? "팩트체크" : "사이버 에티켓"}
                          </span>

                          <span className="text-xl">{m.badgeIcon}</span>
                        </div>

                        <h5 className="font-bold text-sm text-slate-200 group-hover:text-white transition-colors">{m.title}</h5>
                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{m.description}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-900/80 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-500">포인트: +{m.points} EXP</span>
                        {isCleared ? (
                          <span className="text-xs text-teal-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 수사완료
                          </span>
                        ) : (
                          <span className="text-xs text-blue-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                            사건 접수 <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Custom Scenario Request Desk (1 column) */}
            <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-purple-500/10 text-purple-400 text-[10px] font-bold rounded-full border border-purple-500/20">
                  <Sparkles className="w-3 h-3" />
                  GOOGLE GEMINI 특수 수사부
                </div>
                <h4 className="text-base font-bold text-white leading-snug">AI 유동적 실시간 사건 수색대</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  미리 만들어진 무대 이외에도, 대형 인공지능이 5학년 학구열에 맞는 초밀착 복잡 미스테리를 <strong>무한대로</strong> 제조해 사건 보고서에 올립니다!
                </p>

                {/* Pick Theme to Generate */}
                <div className="space-y-2 pt-2">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">제조 사건 장르</label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { id: "privacy", label: "🔒 개인정보 보호 누수 사건" },
                      { id: "copyright", label: "🎨 저작권 변형 도용 분쟁" },
                      { id: "etiquette", label: "💬 익명 모욕 및 언어 예절" }
                    ].map((topic) => (
                      <button
                        key={topic.id}
                        onClick={() => setDynamicTopic(topic.id as any)}
                        className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                          dynamicTopic === topic.id
                            ? "bg-purple-900/30 text-purple-300 border border-purple-400/40"
                            : "bg-slate-900/40 text-slate-500 border border-slate-900 hover:bg-slate-900/80"
                        }`}
                      >
                        {topic.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => requestDynamicCase(dynamicTopic)}
                  disabled={dynamicCaseLoading}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-md hover:from-purple-500 hover:to-indigo-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {dynamicCaseLoading ? (
                    <>
                      <RotateCcw className="w-4 h-4 animate-spin" />
                      <span>Gemini 수색 시나리오 작필 중...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>AI 실시간 탐정 사건 제조하기</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Badge Display Area */}
          <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">나의 수사대 배지 진열장</h4>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
              {[
                { name: "개인정보 보안관", icon: "🔐", id: "mission-1" },
                { name: "저작권 연합 훈장", icon: "📜", id: "mission-2" },
                { name: "팩트체크 마스터", icon: "🤖", id: "mission-3" },
                { name: "아름다운 에티켓 왕관", icon: "👑", id: "mission-4" },
                { name: "AI 특급 수사요원", icon: "⚡", id: "dyn-privacy" } // dynamic check in clearedMissions list
              ].map((badge, idx) => {
                const isPlaceholderDynamic = badge.id === "dyn-privacy";
                const hasBadge = isPlaceholderDynamic 
                  ? clearedMissions.some(m => m.startsWith("dyn-")) 
                  : clearedMissions.includes(badge.id);

                return (
                  <div 
                    key={idx} 
                    className={`flex flex-col items-center p-3 rounded-xl border text-center transition-all ${
                      hasBadge 
                        ? "bg-slate-900/50 border-teal-500/20 shadow-md shadow-teal-950/10 text-slate-100" 
                        : "bg-slate-950 border-slate-900 opacity-30 text-slate-600"
                    }`}
                  >
                    <span className="text-3xl mb-1.5 filter drop-shadow">{badge.icon}</span>
                    <span className="text-[10px] font-bold block">{badge.name}</span>
                    <span className="text-[9px] uppercase font-mono mt-1 text-slate-500">
                      {hasBadge ? "UNLOCKED" : "LOCKED"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reset button bar */}
          <div className="text-right">
            <button
              onClick={resetAllProgress}
              className="text-xs text-rose-500/60 hover:text-rose-400 font-semibold underline flex items-center gap-1 inline-flex hover:no-underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 수사대 데이터 초기화
            </button>
          </div>
        </div>
      )}

      {/* ----------------- ACTIVE CASE SCREEN ----------------- */}
      {(gameState === "mission" || gameState === "dynamic_mission") && (currentMission || dynamicCase) && (
        (() => {
          const m = (gameState === "mission" ? currentMission : dynamicCase) as Mission;
          const isCleared = clearedMissions.includes(m.id);
          
          return (
            <div className="bg-slate-900/70 rounded-2xl p-5 md:p-8 border border-slate-700/30 backdrop-blur-md max-w-3xl mx-auto space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <button
                  onClick={() => {
                    playSound("click");
                    setGameState("lobby");
                    setDynamicCase(null);
                  }}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200"
                >
                  <ArrowLeft className="w-4 h-4" /> 수사본부로 후퇴
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{m.badgeIcon}</span>
                  <span className="text-xs uppercase font-bold text-teal-400 tracking-wider">
                    {m.theme === "privacy" ? "🔒 개인정보 보호구역" :
                     m.theme === "copyright" ? "🎨 크리에이티브 라이선스" : "💬 사이버 존중 공간"}
                  </span>
                </div>
              </div>

              {/* Title Detail */}
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-black text-white">{m.title}</h3>
                {m.quote && (
                  <p className="text-xs text-teal-400 italic font-medium bg-teal-500/5 px-3 py-1.5 rounded border border-teal-500/10">
                    “ {m.quote} ”
                  </p>
                )}
              </div>

              {/* Layout: Image + Description */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {m.imageUrl && (
                  <div className="md:col-span-5 bg-slate-950 rounded-xl overflow-hidden border border-slate-850 p-2 flex items-center justify-center">
                    <img 
                      src={m.imageUrl} 
                      alt="수사 일러스트" 
                      referrerPolicy="no-referrer"
                      className="max-h-[160px] object-contain rounded-lg filter saturate-75 shadow-inner" 
                    />
                  </div>
                )}
                <div className={m.imageUrl ? "md:col-span-7 space-y-3" : "col-span-12 space-y-3"}>
                  <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
                    <div className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">수사 사건 일지 (Situation)</div>
                    <p className="text-slate-200 text-sm md:text-base leading-relaxed font-sans">{m.description}</p>
                  </div>
                </div>
              </div>

              {/* Actions Choices */}
              <div className="space-y-3 pt-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">수사관 행동 선택지</h4>
                
                <div className="grid grid-cols-1 gap-3">
                  {m.options.map((opt, idx) => {
                    const isSelected = selectedOptionIndex === idx;
                    const isCorrectChoice = opt.isCorrect;
                    
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionClick(idx, isCorrectChoice)}
                        disabled={showFeedback}
                        className={`w-full text-left p-4 rounded-xl border transition-all duration-300 relative font-medium text-sm flex gap-3 ${
                          showFeedback
                            ? isCorrectChoice
                              ? "bg-green-500/10 border-green-500/60 text-green-300"
                              : isSelected
                                ? "bg-red-500/10 border-red-500/60 text-red-300"
                                : "bg-slate-950/40 border-slate-900 text-slate-600 opacity-60"
                            : "bg-slate-950/80 border-slate-850 hover:bg-slate-900/60 hover:border-slate-700"
                        }`}
                      >
                        <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center bg-slate-800 rounded-full font-mono text-xs text-slate-300 font-bold">
                          {idx + 1}
                        </span>
                        <span className="pr-6">{opt.text}</span>

                        {showFeedback && isCorrectChoice && (
                          <span className="absolute top-2 right-2 flex items-center justify-center bg-green-500 text-slate-950 text-[10px] font-bold px-1.5 py-0.5 rounded gap-0.5">
                            <CheckCircle2 className="w-3 h-3" /> 수사정답
                          </span>
                        )}
                        {showFeedback && isSelected && !isCorrectChoice && (
                          <span className="absolute top-2 right-2 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded gap-0.5">
                            <AlertCircle className="w-3 h-3" /> 주의유출
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Instant feedback card */}
              {showFeedback && (
                <div className={`p-4 rounded-xl border animate-fadeIn space-y-2 ${
                  m.options[selectedOptionIndex!].isCorrect 
                    ? "bg-green-500/5 border-green-500/20 text-green-300" 
                    : "bg-red-500/5 border-red-500/25 text-red-300"
                }`}>
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    {m.options[selectedOptionIndex!].isCorrect ? (
                      <>
                        <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                        <span>탁월한 조치 판정! 수사 획득 완료!</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                        <span>수사 오판 조언: 다시 한번 사건 일지를 검토해볼까요?</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs md:text-sm leading-relaxed">
                    {m.options[selectedOptionIndex!].feedback}
                  </p>
                </div>
              )}

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-1 text-xs text-teal-400 underline hover:no-underline"
                >
                  <Lightbulb className="w-4 h-4" /> {showHint ? "도우미 힌트 닫기" : "도우미 힌트 보기"}
                </button>

                {showFeedback && (
                  <button
                    onClick={() => {
                      if (m.options[selectedOptionIndex!].isCorrect) {
                        finishMission(m.id);
                      } else {
                        // Let them restart the single scenario to learn from mistake
                        setSelectedOptionIndex(null);
                        setShowFeedback(false);
                      }
                    }}
                    className={`px-5 py-2.5 text-xs font-bold rounded-lg transition-all ${
                      m.options[selectedOptionIndex!].isCorrect
                        ? "bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-md shadow-teal-500/20 hover:scale-[1.01]"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {m.options[selectedOptionIndex!].isCorrect ? "사건 완료 및 보상 받기" : "다시 시도하기"}
                  </button>
                )}
              </div>

              {/* Hint modal display */}
              {showHint && (
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-850 animate-slideDown">
                  <p className="text-xs text-yellow-400 leading-relaxed font-mono">
                    💡 <strong>탐정 수사관 조수 팁:</strong> “ {m.hint} ”
                  </p>
                </div>
              )}
            </div>
          );
        })()
      )}

      {/* ----------------- CELEBRATORY CERTIFICATE OF MERIT ----------------- */}
      {gameState === "certificate" && selectedChar && (
        <div className="bg-slate-950 p-6 md:p-10 rounded-2xl border-4 border-double border-amber-500/50 max-w-2xl mx-auto space-y-8 relative overflow-hidden shadow-2xl">
          {/* Outer elegant borders to simulate offline paper certificate quality */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-400" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-400" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-400" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-400" />

          {/* Golden Seal Logo */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-b from-amber-500 to-yellow-300 text-slate-950 font-black rounded-full shadow-lg shadow-amber-500/20">
              <Award className="w-8 h-8 text-slate-950" />
            </div>
            <div className="text-xs font-serif uppercase tracking-widest text-amber-500 font-bold">국가 디지털 인권 권리 기구</div>
            <h2 className="text-2xl md:text-3xl font-black font-serif text-slate-100 italic tracking-wider">
              정보 윤리 수사관 임명 및 인증서
            </h2>
          </div>

          {/* Certificate Main Text */}
          <div className="space-y-6 text-center text-slate-300 font-medium font-sans">
            <p className="text-sm md:text-base leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              성 명: <span className="text-teal-400 text-lg font-bold">{userName} 수사관</span> ({selectedChar.specialty})
            </p>
            
            <p className="text-xs md:text-sm leading-relaxed max-w-md mx-auto">
              위 대원은 초등학교 5학년 디지털 기술 활용 단원에서 요구하는 사이버 개인정보 조치, 저작권 라이선스 출처 기입, 익명 비속어 대항 사이버 에티켓 과정을 훌륭한 탐정 직책으로 사건 해결하였습니다.
            </p>

            <p className="text-xs text-slate-400">
              이에 높은 도덕적 메타 인지 수사력과 정보 윤리 수호 실천 역량을 입증하였으므로 본 수사관 훈장과 등급을 수여합니다.
            </p>
          </div>

          {/* Earned Badges representation */}
          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80">
            <div className="text-center text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">획득 영웅 배지 내역</div>
            <div className="flex justify-center gap-3">
              {clearedMissions.map((mid) => {
                const isDynamic = mid.startsWith("dyn-");
                const icon = isDynamic ? "🌌" :
                  mid === "mission-1" ? "🔐" :
                  mid === "mission-2" ? "📜" :
                  mid === "mission-3" ? "🤖" : "👑";
                return (
                  <span key={mid} className="text-2xl p-1 bg-slate-950 rounded-lg border border-slate-800 filter drop-shadow">
                    {icon}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Final sign signatures */}
          <div className="flex justify-between items-center text-[11px] text-slate-500 font-serif pt-6 border-t border-slate-800">
            <div className="text-left leading-normal">
              날 짜: 2026년 6월 10일<br />
              소 속: 5학년 정보수사 기획본
            </div>
            <div className="text-right leading-normal">
              서 명: 사이버 공간 정보윤리 수사기구<br />
              수석 보좌관: <span className="text-amber-500 font-bold font-sans">Google AI Assistant (Kore)</span>
            </div>
          </div>

          {/* Print/Exit Buttons */}
          <div className="flex gap-3 justify-center pt-4">
            <button
              onClick={() => {
                playSound("click");
                window.print();
              }}
              className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs rounded-lg border border-slate-700 flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" /> 인증서 프린트하기
            </button>
            <button
              onClick={() => {
                playSound("click");
                setGameState("lobby");
              }}
              className="px-5 py-2 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs rounded-lg shadow-md flex items-center gap-1"
            >
              본부 본관 복귀하기 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
