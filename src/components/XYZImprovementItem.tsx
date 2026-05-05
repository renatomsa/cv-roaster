import type { XYZImprovement } from '@/types/analysis';
import { ArrowRight } from 'lucide-react';

interface Props {
  item: XYZImprovement;
}

export default function XYZImprovementItem({ item }: Props) {
  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        <div className="p-4 bg-slate-50">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Antes</span>
          </div>
          <p className="text-sm text-slate-500 italic leading-relaxed">{item.originalBullet}</p>
        </div>
        <div className="p-4 bg-emerald-50">
          <div className="flex items-center gap-1.5 mb-2">
            <ArrowRight className="w-3 h-3 text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
              Depois (XYZ)
            </span>
          </div>
          <p className="text-sm text-slate-800 font-medium leading-relaxed">{item.improvedBullet}</p>
        </div>
      </div>
      <div className="px-4 py-3 bg-white border-t border-slate-100">
        <p className="text-xs text-slate-500">{item.explanation}</p>
      </div>
    </div>
  );
}
