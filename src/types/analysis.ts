export interface GrammarIssue {
  original: string;
  correction: string;
  explanation: string;
}

export interface WordRepetition {
  word: string;
  count: number;
  suggestion: string;
}

export interface XYZImprovement {
  originalBullet: string;
  improvedBullet: string;
  explanation: string;
}

export interface SkillsMatch {
  matching: string[];
  missing: string[];
  niceToHave: string[];
}

export interface AnalysisResult {
  roastIntro: string;
  overallScore: number;
  atsTips: string[];
  grammarIssues: GrammarIssue[];
  wordRepetitions: WordRepetition[];
  xyzImprovements: XYZImprovement[];
  skillsMatch: SkillsMatch;
  topRecommendations: string[];
}
