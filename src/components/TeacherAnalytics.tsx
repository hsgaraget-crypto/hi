import { useState } from "react";
import { StudentScore } from "../types";
import { INITIAL_CLASS_SCORES } from "../data";
import { generateClientSideAnalytics } from "../utils";
import { BarChart, Users, Star, Brain, HelpCircle, Sparkles, Wand2, RefreshCw } from "lucide-react";

interface TeacherAnalyticsProps {
  userScore: {
    name: string;
    privacy: number;
    copyright: number;
    etiquette: number;
  } | null;
}

export default function TeacherAnalytics({ userScore }: TeacherAnalyticsProps) {
  const [scores, setScores] = useState<StudentScore[]>(() => {
    const list = [...INITIAL_CLASS_SCORES];
    if (userScore) {
      list.push({
        studentName: `${userScore.name} (나의 수사 점수)`,
        privacyScore: userScore.privacy,
        copyrightScore: userScore.copyright,
        etiquetteScore: userScore.etiquette,
        completedAt: new Date().toISOString().substring(0, 16).replace("T", " ")
      });
    }
    return list;
  });

  const [aiAnalysis, setAiAnalysis] = useState<{
    summary: string;
    supplementIdeas: string[];
    isDynamic: boolean;
    warning?: string;
  } | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  // Calculate averages
  const avgPrivacy = Math.round(scores.reduce((sum, s) => sum + s.privacyScore, 0) / scores.length);
  const avgCopyright = Math.round(scores.reduce((sum, s) => sum + s.copyrightScore, 0) / scores.length);
  const avgEtiquette = Math.round(scores.reduce((sum, s) => sum + s.etiquetteScore, 0) / scores.length);

  // Determine low point
  const lowestTheme = 
    avgCopyright <= avgPrivacy && avgCopyright <= avgEtiquette ? "저작권 및 출처 표기" :
    avgPrivacy <= avgCopyright && avgPrivacy <= avgEtiquette ? "개인정보 보호" : "사이버 예절";

  const triggerAiAnalysis = async () => {
    setIsLoading(true);
    
    // Simulate real-time data analytical parsing and consultative idea curation
    setTimeout(() => {
      try {
        const result = generateClientSideAnalytics(scores);
        setAiAnalysis({
          summary: result.summary,
          supplementIdeas: result.supplementIdeas,
          isDynamic: true
        });
      } catch (error) {
        console.error("Local analytics compilation failed", error);
      } finally {
        setIsLoading(false);
      }
    }, 600);
  };

  return (
    <div className="bg-slate-900/40 rounded-2xl p-6 md:p-8 border border-slate-700/30 backdrop-blur-md space-y-8 shadow-xl">
      {/* Upper header summary */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/10 text-teal-400 text-xs font-semibold rounded-full border border-teal-500/20 mb-2">
            <Users className="w-3.5 h-3.5" />
            교사 모드 기구 (Teacher Analytics Station)
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white">학습 분석 및 강약점 진단 대시보드</h3>
          <p className="text-sm text-slate-400 mt-1">
            개인정보, 저작권, 사이버 에티켓의 오답률을 실시간 분석해 맞춤 보충 지도안을 제안합니다.
          </p>
        </div>
      </div>

      {/* Grid of Student stats vs Average Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Table of Students */}
        <div className="lg:col-span-7 bg-slate-950/40 p-4 md:p-5 rounded-xl border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" /> 수사 대원 성적부 리스트
            </h4>
            <span className="text-xs text-slate-500 font-mono">총 대원: {scores.length}명</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900/30">
                  <th className="py-2.5 px-3">학생 수사대원</th>
                  <th className="py-2.5 px-3 text-center">개인정보</th>
                  <th className="py-2.5 px-3 text-center">저작권</th>
                  <th className="py-2.5 px-3 text-center">에티켓</th>
                  <th className="py-2.5 px-3 text-right text-slate-500">완료 시간</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {scores.map((s, index) => (
                  <tr 
                    key={index} 
                    className={`hover:bg-slate-800/20 transition-colors ${
                      s.studentName.includes("나의 수사 점수") ? "bg-gradient-to-r from-teal-500/5 to-cyan-500/5 font-medium text-teal-300" : ""
                    }`}
                  >
                    <td className="py-3 px-3 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-600 flex-shrink-0" style={{
                        backgroundColor: s.studentName.includes("나의 수사 점수") ? "#2dd4bf" : index % 3 === 0 ? "#3b82f6" : index % 3 === 1 ? "#ec4899" : "#a855f7"
                      }} />
                      {s.studentName}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full font-mono text-xs font-semibold ${
                        s.privacyScore >= 90 ? "bg-green-500/10 text-green-400" : s.privacyScore >= 70 ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"
                      }`}>{s.privacyScore}점</span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full font-mono text-xs font-semibold ${
                        s.copyrightScore >= 90 ? "bg-green-500/10 text-green-400" : s.copyrightScore >= 70 ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"
                      }`}>{s.copyrightScore}점</span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full font-mono text-xs font-semibold ${
                        s.etiquetteScore >= 90 ? "bg-green-500/10 text-green-400" : s.etiquetteScore >= 70 ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"
                      }`}>{s.etiquetteScore}점</span>
                    </td>
                    <td className="py-3 px-3 text-right text-slate-500 text-[11px] font-mono">
                      {s.completedAt ? s.completedAt.substring(5) : "마스터 서버"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Aggregated Strengths & Weaknesses */}
        <div className="lg:col-span-5 bg-slate-950/40 p-5 rounded-xl border border-slate-800/80 space-y-6">
          <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <BarChart className="w-4 h-4 text-blue-400" /> 핵심 영역 평균성 및 취약 보디빌딩
          </h4>

          <div className="space-y-4">
            {/* Privacy */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-300">
                <span>개인정보 보안 등급 (Privacy Area)</span>
                <span className="font-mono text-slate-200 font-bold">{avgPrivacy}점</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full transition-all duration-1000"
                  style={{ width: `${avgPrivacy}%` }}
                />
              </div>
            </div>

            {/* Copyright */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-300">
                <span>저작권 표기 이해도 (Copyright Area)</span>
                <span className="font-mono text-slate-200 font-bold text-rose-400">{avgCopyright}점</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full transition-all duration-1000"
                  style={{ width: `${avgCopyright}%` }}
                />
              </div>
            </div>

            {/* Etiquette */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-300">
                <span>사이버 통신 언어 에티켓 (Etiquette Area)</span>
                <span className="font-mono text-slate-200 font-bold">{avgEtiquette}점</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000"
                  style={{ width: `${avgEtiquette}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800/80 text-xs text-slate-400 leading-relaxed">
            📢 <span className="font-bold text-rose-400">데이터 판정 취약점:</span> 현재 우리 수사대의 1순위 집중 훈련 분야는 단연 <span className="text-rose-400 font-bold">‘{lowestTheme}’</span> 파트입니다. 교사의 집중 피드백이 권유됩니다.
          </div>
        </div>
      </div>

      {/* AI Analyzer Segment */}
      <div className="bg-gradient-to-r from-blue-950/20 via-slate-900/40 to-teal-950/20 p-5 md:p-6 rounded-2xl border border-blue-900/30 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10">
          <Wand2 className="w-24 h-24 text-teal-400" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Brain className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm md:text-base font-bold text-white flex items-center gap-1.5">
                Google AI Studio: 지능형 학급 통계진단기
                <Sparkles className="w-4 h-4 text-yellow-400" />
              </h4>
              <p className="text-xs text-slate-400">학급 성적을 바탕으로 Gemini가 교정 보충 학습 활성화를 제시합니다.</p>
            </div>
          </div>

          <button
            onClick={triggerAiAnalysis}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-medium text-xs rounded-xl hover:from-teal-400 hover:to-blue-500 shadow-md shadow-teal-950/50 disabled:opacity-50 transition-all duration-300"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>데이터 수치 해독 중...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>AI 원클릭 교재 요약 & 보충활동 추천 받기</span>
              </>
            )}
          </button>
        </div>

        {/* Loading display */}
        {isLoading && (
          <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-800 text-center space-y-3 animate-pulse">
            <div className="inline-block p-2.5 bg-teal-950/50 rounded-full text-teal-400 mb-1">
              <Brain className="w-6 h-6 animate-spin" />
            </div>
            <p className="text-sm font-semibold text-slate-200">AI 수석 멘토가 학생들의 오답을 실시간 격자 분석하고 있습니다...</p>
            <p className="text-xs text-slate-500">“각 학생의 영역별 오답 데이터를 모아 매칭 수업 시나리오를 제조하는 중입니다.”</p>
          </div>
        )}

        {/* Result display */}
        {aiAnalysis && !isLoading && (
          <div className="space-y-4 animate-fadeIn">
            {aiAnalysis.warning && (
              <div className="text-[10px] text-amber-400 font-mono bg-amber-500/5 px-2 py-1 rounded inline-block border border-amber-500/10">
                ⚠️ {aiAnalysis.warning}
              </div>
            )}
            <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 text-slate-200 text-sm leading-relaxed">
              <span className="font-bold text-teal-400 block mb-1">🔍 AI 오답 피드백 요약</span>
              “ {aiAnalysis.summary} ”
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {aiAnalysis.supplementIdeas.map((idea, idx) => (
                <div key={idx} className="bg-slate-900/30 p-4 rounded-xl border border-slate-800 hover:border-teal-500/30 transition-all duration-300 group">
                  <div className="w-6 h-6 rounded-full bg-teal-950/80 text-teal-300 flex items-center justify-center font-bold text-xs mb-2 group-hover:bg-teal-500 group-hover:text-slate-900 transition-colors">
                    {idx + 1}
                  </div>
                  <h5 className="text-slate-200 text-xs font-bold mb-1">교실 제안 훈련 {idx + 1}</h5>
                  <p className="text-slate-400 text-xs leading-relaxed">{idea}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!aiAnalysis && !isLoading && (
          <div className="bg-slate-900/20 p-5 rounded-xl border border-slate-800/40 text-center text-xs text-slate-500">
            버튼을 클릭하면 위 학생 3명(및 사용자 추가 성적) 데이터셋을 분석해 교정 피드백 리포트를 출력합니다.
          </div>
        )}
      </div>
    </div>
  );
}
