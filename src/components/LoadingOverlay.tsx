'use client';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

const MESSAGES = [
  'Diagnosticando suas escolhas de carreira...',
  "Contando quantas vezes você escreveu 'proativo'...",
  'Consultando 20 anos de currículos terríveis...',
  'Calculando o estrago...',
  'Traduzindo buzzwords corporativos para português real...',
  "Encontrando o potencial escondido (ele está lá, juro)...",
  'Verificando se o ATS da Gupy vai entender isso...',
  'Preparando feedback brutalmente honesto...',
  "Contando quantas vezes aparece 'responsável por'...",
  'Reescrevendo seus bullets no padrão Google...',
];

export default function LoadingOverlay() {
  const [messageIdx, setMessageIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIdx((i) => (i + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-violet-950/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-violet-800/50 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-rose-400 animate-spin" />
        </div>
      </div>
      <div className="text-center px-6 max-w-sm">
        <p className="text-white font-semibold text-lg">{MESSAGES[messageIdx]}</p>
        <p className="text-violet-400 text-sm mt-2">Isso leva uns 15-30 segundos. Estamos sendo minuciosos.</p>
      </div>
    </div>
  );
}
