import { z } from 'zod';

export const AnalysisResultSchema = z.object({
  roastIntro: z.string(),
  overallScore: z.number().int().min(0).max(100),
  atsTips: z.array(z.string()),
  grammarIssues: z.array(
    z.object({
      original: z.string(),
      correction: z.string(),
      explanation: z.string(),
    })
  ),
  wordRepetitions: z.array(
    z.object({
      word: z.string(),
      count: z.number().int().positive(),
      suggestion: z.string(),
    })
  ),
  xyzImprovements: z.array(
    z.object({
      originalBullet: z.string(),
      improvedBullet: z.string(),
      explanation: z.string(),
    })
  ),
  skillsMatch: z.object({
    matching: z.array(z.string()),
    missing: z.array(z.string()),
    niceToHave: z.array(z.string()),
  }),
  topRecommendations: z.array(z.string()).min(1).max(5),
});
