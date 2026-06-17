import { useState } from "react";
import { DESIGN_JOURNAL_DATA } from "../data";
import { BookOpen, Sparkles, Cpu, Trophy, ArrowRight, ShieldCheck, HelpCircle, Code, Image as ImageIcon } from "lucide-react";

export default function JournalView() {
  const [activeTab, setActiveTab] = useState("concept");

  return (
    <div className="bg-slate-900/60 rounded-2xl p-6 md:p-8 border border-slate-700/50 backdrop-blur-md shadow-2xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-full border border-blue-500/20 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            에듀테크 디자인 저널 (EduTech Design Journal)
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-300 to-indigo-400">
            사이버 공간의 정보 윤리 수사대 기획 설계서
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            초등학교 5학년 <span className="text-teal-400">‘디지털 기술의 활용’</span> 단원 맞춤형 교육 설계 및 공학 가치 저널
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
          <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
          <span className="text-xs font-mono text-slate-300">SYSTEM: ACTIVE V.12</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
        {DESIGN_JOURNAL_DATA.map((tab) => (
          <button
            key={tab.sectionId}
            onClick={() => setActiveTab(tab.sectionId)}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-xs md:text-sm transition-all duration-300 ${
              activeTab === tab.sectionId
                ? "bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg shadow-blue-500/20 scale-[1.02] border-t border-blue-400"
                : "bg-slate-800/40 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            {tab.sectionId === "concept" && <Sparkles className="w-4 h-4" />}
            {tab.sectionId === "features" && <Trophy className="w-4 h-4" />}
            {tab.sectionId === "algorithm" && <Cpu className="w-4 h-4" />}
            {tab.sectionId === "contrast" && <ShieldCheck className="w-4 h-4" />}
            {tab.title.split(". ")[1]}
          </button>
        ))}
      </div>

      {/* Tab Content Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
        <div className="lg:col-span-7 flex flex-col justify-between bg-slate-800/40 p-6 rounded-2xl border border-slate-700/30 text-slate-300">
          <div>
            {DESIGN_JOURNAL_DATA.map((tab) => {
              if (tab.sectionId !== activeTab) return null;
              return (
                <div key={tab.sectionId} className="space-y-4 animate-fadeIn">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="text-teal-400 text-xl font-mono">{tab.title.split(". ")[0]}.</span>
                    {tab.title.split(". ")[1]}
                  </h3>
                  <h4 className="text-sm font-semibold text-teal-300">
                    {tab.subtitle}
                  </h4>
                  <p className="text-sm md:text-base text-slate-300 leading-relaxed bg-slate-900/40 p-4 rounded-xl border border-slate-800">
                    {tab.content}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <div className="text-xs text-slate-500 font-mono flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-slate-800 rounded font-semibold text-teal-400">5th Grade Target</span>
              지도교수: 윤리 공학 위원회 | 에듀테크 테크놀로지 융합 저널
            </div>
          </div>
        </div>

        {/* Visual flow or supplementary details */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-800/20 to-slate-900/60 p-6 rounded-2xl border border-slate-700/30 flex flex-col justify-between">
          <h4 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-1.5 font-mono">
            <Code className="w-4 h-4 text-blue-400" /> SYSTEM ARCHITECTURE & LEARNING STREAM
          </h4>

          {activeTab === "concept" && (
            <div className="space-y-3">
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60">
                <div className="text-xs text-blue-400 font-semibold mb-1">핵심 도구 (EduTech Instrument)</div>
                <div className="text-sm text-slate-200">탐정 스토리텔링 + 반응형 모바일 시뮬레이터</div>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60">
                <div className="text-xs text-teal-400 font-semibold mb-1">학습 핵심 (Learning Intention)</div>
                <div className="text-sm text-slate-200">개인정보 보호 범위, CCL 구분, 사이버 폭력 방지 대안 실천력 배양</div>
              </div>
            </div>
          )}

          {activeTab === "features" && (
            <div className="space-y-2">
              <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded-lg text-xs">
                <span className="w-7 h-7 flex items-center justify-center bg-blue-500/20 text-blue-300 font-bold rounded-lg">1</span>
                <span>수사관 아바타 선택 및 탐정 활동명 설정</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded-lg text-xs">
                <span className="w-7 h-7 flex items-center justify-center bg-teal-500/20 text-teal-300 font-bold rounded-lg">2</span>
                <span>4개 테마의 수사 미션 진행 & 배지 수집</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded-lg text-xs">
                <span className="w-7 h-7 flex items-center justify-center bg-indigo-500/20 text-indigo-300 font-bold rounded-lg">3</span>
                <span>수사 보고서 작성 완료 및 인증서 발송</span>
              </div>
            </div>
          )}

          {activeTab === "algorithm" && (
            <div className="space-y-4">
              <div className="text-xs text-slate-400 font-mono bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <p className="text-teal-400 font-semibold mb-1"># Google AI Studio Prompt Pattern</p>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  "개인정보, 저작권, 사이버 예절 중 하나를 택해 5학년 수준의 흥미진진한 탐정 시나리오를 만들어줘. 3개 선택지와 상냥한 피드백을 포함해."
                </p>
              </div>
              <div className="text-xs text-slate-400 font-mono bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <p className="text-blue-400 font-semibold mb-1"># AI Teacher Dashboard Analytics</p>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  "학생 오답 데이터를 기반으로 이 학급의 최고 단점을 한 문장으로 진단하고 맞춤 교실 활동 아이디어 3개를 제시해줘."
                </p>
              </div>
            </div>
          )}

          {activeTab === "contrast" && (
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="text-xs font-semibold text-slate-300 border-b border-slate-800 pb-1 flex justify-between">
                <span>학습 전달성 비교</span>
                <span className="text-teal-400 font-mono">VS</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 bg-slate-850 rounded border border-slate-800 text-slate-400">
                  <p className="font-bold text-rose-400 mb-1">기존 교과수업</p>
                  단순 주입식 암기<br />피드백 지연<br />정적 PPT 위주
                </div>
                <div className="p-2 bg-slate-800 rounded border border-slate-700 text-slate-200">
                  <p className="font-bold text-teal-400 mb-1">본 에듀테크 플랫폼</p>
                  1:1 AI 상호작용 피드백<br />수사대 캐릭터 몰입<br />교사 지원 AI 통계
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>설계 방법론</span>
            <span className="text-blue-400 font-semibold">반응형 웹 UI (React + Tailwind)</span>
          </div>
        </div>
      </div>

      {/* Prompt Guideline & Image Sources Drawer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/40 p-6 rounded-2xl border border-slate-800">
        <div>
          <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3">
            <Code className="w-4 h-4 text-teal-400" />
            AI 프롬프트 가이드 (Slide 12)
          </h4>
          <div className="space-y-2.5 text-xs text-slate-400">
            <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              <span className="font-bold text-teal-400">역할(Persona):</span> 초등 5학년 수준 눈높이의 친근감 넘치는 아동 발달 지향 ‘정보 윤리 수사대’ 교육 헬프 멘토.
            </div>
            <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              <span className="font-bold text-blue-400">실시간 사건생성:</span> 5학년 단톡방, 마라탕, 게임, 블로그 등 아이들의 흥미 관심사에 착안한 지문 레이아웃.
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3">
            <ImageIcon className="w-4 h-4 text-indigo-400" />
            활용 이미지 출처 (Slide 13-14)
          </h4>
          <div className="space-y-2 text-[11px] text-slate-400 font-mono max-h-[110px] overflow-y-auto pr-1">
            <p className="bg-slate-900/40 p-1.5 rounded-md">• <span className="text-blue-400">Cyber Shield:</span> pngtree.com/png-vector/20260517/ourlarge/...</p>
            <p className="bg-slate-900/40 p-1.5 rounded-md">• <span className="text-teal-400">Digital Law Set:</span> media.istockphoto.com/id/928334318/v...</p>
            <p className="bg-slate-900/40 p-1.5 rounded-md">• <span className="text-indigo-400">Fact Checking:</span> static.vecteezy.com/system/resources/pre...</p>
            <p className="bg-slate-900/40 p-1.5 rounded-md">• <span className="text-rose-400">Cyber Harassment:</span> media.istockphoto.com/id/1472241943/v...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
