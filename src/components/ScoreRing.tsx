'use client';
import { useEffect, useState } from 'react';

interface Props {
  score: number;
}

function scoreColor(score: number) {
  if (score >= 71) return '#10b981'; // emerald
  if (score >= 41) return '#f59e0b'; // amber
  return '#f43f5e'; // rose
}

function scoreLabel(score: number) {
  if (score >= 71) return 'ATS-Aprovado';
  if (score >= 41) return 'Precisa Melhorar';
  return 'Zona de Perigo';
}

export default function ScoreRing({ score }: Props) {
  const [animated, setAnimated] = useState(0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const offset = circumference - (animated / 100) * circumference;
  const color = scoreColor(score);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="10" />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900">{score}</span>
          <span className="text-xs text-slate-400">/100</span>
        </div>
      </div>
      <span className="text-sm font-semibold" style={{ color }}>
        {scoreLabel(score)}
      </span>
    </div>
  );
}
