'use client';
import { useState } from 'react';
import UploadForm from '@/components/UploadForm';
import ResultsDashboard from '@/components/ResultsDashboard';
import type { AnalysisResult } from '@/types/analysis';
import { Flame } from 'lucide-react';

export default function HomePage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  return (
    <main>
      <header className="bg-violet-950 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-9 h-9 bg-rose-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">CV Roaster</h1>
            <p className="text-xs text-violet-300 leading-tight">
              Honestos o suficiente para você conseguir a entrevista
            </p>
          </div>
        </div>
      </header>

      {!analysis ? (
        <>
          <div className="bg-gradient-to-b from-violet-950 via-violet-900 to-violet-800 py-16 px-4">
            <div className="max-w-2xl mx-auto text-center">
              <span className="inline-block text-xs font-semibold tracking-widest text-rose-400 uppercase mb-4">
                Análise de Currículo com IA
              </span>
              <h2 className="text-4xl font-black text-white mb-5 leading-tight">
                Seu currículo está sendo ignorado?
              </h2>
              <p className="text-violet-200 text-base leading-relaxed">
                Envie seu currículo e cole o link de uma vaga no LinkedIn. Analisamos a
                compatibilidade com ATS, reescrevemos seus bullets mais fracos com o{' '}
                <span className="text-white font-semibold">Método XYZ do Google</span> e dizemos
                exatamente o que está te custando entrevistas — sem papas na língua.
              </p>
            </div>
          </div>
          <div className="bg-slate-50">
            <UploadForm onResult={setAnalysis} />
          </div>
        </>
      ) : (
        <ResultsDashboard analysis={analysis} onReset={() => setAnalysis(null)} />
      )}
    </main>
  );
}
