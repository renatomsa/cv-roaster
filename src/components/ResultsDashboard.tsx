'use client';
import type { AnalysisResult } from '@/types/analysis';
import RoastCard from './RoastCard';
import SectionCard from './SectionCard';
import ScoreRing from './ScoreRing';
import GrammarIssueItem from './GrammarIssueItem';
import XYZImprovementItem from './XYZImprovementItem';
import SkillsMatchGrid from './SkillsMatchGrid';
import {
  Target,
  BookOpen,
  Repeat2,
  Zap,
  Briefcase,
  ListChecks,
  RefreshCw,
} from 'lucide-react';

interface Props {
  analysis: AnalysisResult;
  onReset: () => void;
}

export default function ResultsDashboard({ analysis, onReset }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Roast intro + score */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3">
          <RoastCard text={analysis.roastIntro} score={analysis.overallScore} />
        </div>
        <div className="flex items-center justify-center bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <ScoreRing score={analysis.overallScore} />
        </div>
      </div>

      {/* Top Recommendations */}
      <SectionCard
        title="Correções Prioritárias"
        icon={<ListChecks className="w-5 h-5 text-violet-600" />}
      >
        <ol className="space-y-3">
          {analysis.topRecommendations.map((rec, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <p className="text-sm text-slate-700 pt-0.5">{rec}</p>
            </li>
          ))}
        </ol>
      </SectionCard>

      {/* Skills Match */}
      <SectionCard
        title="Compatibilidade de Habilidades"
        icon={<Briefcase className="w-5 h-5 text-violet-500" />}
      >
        <SkillsMatchGrid skills={analysis.skillsMatch} />
      </SectionCard>

      {/* ATS Tips */}
      {analysis.atsTips.length > 0 && (
        <SectionCard
          title="Dicas de Otimização para ATS"
          icon={<Target className="w-5 h-5 text-indigo-500" />}
        >
          <ul className="space-y-2">
            {analysis.atsTips.map((tip, i) => (
              <li key={i} className="flex gap-3 items-start text-sm text-slate-700">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2" />
                {tip}
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      {/* XYZ Improvements */}
      {analysis.xyzImprovements.length > 0 && (
        <SectionCard
          title="Melhoria de Bullets (Método XYZ)"
          icon={<Zap className="w-5 h-5 text-amber-500" />}
        >
          <div className="space-y-4">
            {analysis.xyzImprovements.map((item, i) => (
              <XYZImprovementItem key={i} item={item} />
            ))}
          </div>
        </SectionCard>
      )}

      {/* Grammar Issues */}
      {analysis.grammarIssues.length > 0 && (
        <SectionCard
          title="Correções Gramaticais"
          icon={<BookOpen className="w-5 h-5 text-emerald-500" />}
        >
          <div className="space-y-3">
            {analysis.grammarIssues.map((issue, i) => (
              <GrammarIssueItem key={i} issue={issue} />
            ))}
          </div>
        </SectionCard>
      )}

      {/* Word Repetitions */}
      {analysis.wordRepetitions.length > 0 && (
        <SectionCard
          title="Repetição de Palavras"
          icon={<Repeat2 className="w-5 h-5 text-rose-500" />}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {analysis.wordRepetitions.map((rep, i) => (
              <div key={i} className="bg-rose-50 rounded-xl p-3 border border-rose-100">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-semibold text-rose-700">&quot;{rep.word}&quot;</span>
                  <span className="text-xs text-rose-500">usado {rep.count}×</span>
                </div>
                <p className="text-xs text-slate-600">Tente: {rep.suggestion}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Reset */}
      <div className="flex justify-center pt-4 pb-8">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 text-slate-600 hover:bg-white hover:border-violet-300 hover:text-violet-700 transition-colors text-sm font-medium shadow-sm"
        >
          <RefreshCw className="w-4 h-4" />
          Analisar outro Currículo
        </button>
      </div>
    </div>
  );
}
