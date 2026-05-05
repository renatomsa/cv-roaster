import type { SkillsMatch } from '@/types/analysis';
import { CheckCircle, XCircle, Sparkles } from 'lucide-react';

interface Props {
  skills: SkillsMatch;
}

interface ColumnProps {
  title: string;
  items: string[];
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
  badgeColor: string;
  emptyText: string;
}

function Column({ title, items, icon, bgColor, textColor, badgeColor, emptyText }: ColumnProps) {
  return (
    <div className={`${bgColor} rounded-xl p-4`}>
      <div className={`flex items-center gap-2 mb-3 ${textColor} font-semibold text-sm`}>
        {icon}
        {title}
        <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>
          {items.length}
        </span>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-slate-400 italic">{emptyText}</p>
      ) : (
        <ul className="space-y-1.5">
          {items.map((skill, i) => (
            <li key={i} className={`text-sm ${textColor} opacity-90 leading-snug`}>
              {skill}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SkillsMatchGrid({ skills }: Props) {
  const hasNoData =
    skills.matching.length === 0 && skills.missing.length === 0 && skills.niceToHave.length === 0;

  if (hasNoData) {
    return (
      <p className="text-sm text-slate-400 italic">
        Nenhuma vaga foi fornecida — adicione uma para ver a análise de habilidades.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Column
        title="Você Tem"
        items={skills.matching}
        icon={<CheckCircle className="w-4 h-4" />}
        bgColor="bg-emerald-50"
        textColor="text-emerald-700"
        badgeColor="bg-emerald-100 text-emerald-700"
        emptyText="Nenhuma habilidade correspondente encontrada"
      />
      <Column
        title="Está Faltando"
        items={skills.missing}
        icon={<XCircle className="w-4 h-4" />}
        bgColor="bg-rose-50"
        textColor="text-rose-700"
        badgeColor="bg-rose-100 text-rose-700"
        emptyText="Sem lacunas críticas — parabéns!"
      />
      <Column
        title="Seria um Diferencial"
        items={skills.niceToHave}
        icon={<Sparkles className="w-4 h-4" />}
        bgColor="bg-violet-50"
        textColor="text-violet-700"
        badgeColor="bg-violet-100 text-violet-700"
        emptyText="Nenhuma habilidade bônus listada"
      />
    </div>
  );
}
