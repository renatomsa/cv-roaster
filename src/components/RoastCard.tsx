import { Flame } from 'lucide-react';

interface Props {
  text: string;
  score: number;
}

export default function RoastCard({ text, score }: Props) {
  return (
    <div className="bg-gradient-to-br from-rose-50 via-rose-50 to-pink-100 border border-rose-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center shadow-md shadow-rose-500/30">
          <Flame className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-bold text-rose-900 mb-1.5 text-sm uppercase tracking-wide">
            O Veredicto
          </h2>
          <p className="text-rose-900/80 leading-relaxed text-sm">{text}</p>
        </div>
        <div className="flex-shrink-0 text-right pl-2">
          <div className="text-4xl font-black text-rose-500 leading-none">{score}</div>
          <div className="text-xs text-rose-900/50 mt-0.5">Pontuação ATS</div>
        </div>
      </div>
    </div>
  );
}
