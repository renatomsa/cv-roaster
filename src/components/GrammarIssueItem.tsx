import type { GrammarIssue } from '@/types/analysis';

interface Props {
  issue: GrammarIssue;
}

export default function GrammarIssueItem({ issue }: Props) {
  return (
    <div className="border border-gray-100 rounded-xl p-4 bg-gray-50">
      <div className="flex flex-wrap gap-3 items-center mb-2">
        <span className="line-through text-red-500 text-sm bg-red-50 px-2 py-0.5 rounded">
          {issue.original}
        </span>
        <span className="text-gray-400 text-sm">→</span>
        <span className="text-green-700 font-medium text-sm bg-green-50 px-2 py-0.5 rounded">
          {issue.correction}
        </span>
      </div>
      <p className="text-xs text-gray-500">{issue.explanation}</p>
    </div>
  );
}
