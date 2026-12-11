export type TermCategory =
  | 'orders'
  | 'directions'
  | 'footwork'
  | 'suburi'
  | 'kamae_targets'
  | 'drills'
  | 'waza'
  | 'concepts'
  | 'equipment';

export type TermLevel = 1 | 2 | 3;

export type FootworkDiagramKey =
  | 'suri-ashi'
  | 'surikomi'
  | 'okuri-ashi'
  | 'ayumi-ashi'
  | 'fumikomi'
  | 'hiraki-ashi'
  | 'tsugi-ashi';

export interface KendoTerm {
  id: string;
  romaji: string;
  kana: string;
  kanji?: string;
  shortMeaning: string;
  dojoAction: string;
  breakdown?: string;
  tip?: string;
  category: TermCategory;
  level: TermLevel;
  quizDistractorGroup?: string;
  image?: string;
  footworkDiagram?: FootworkDiagramKey;
}

export interface JapaneseNumber {
  value: number;
  romaji: string;
  altRomaji?: string;
  kana: string;
  kanji: string;
  note?: string;
}

export interface KataStep {
  stepNumber: number;
  phase: string;
  uchidachi: string;
  shidachi: string;
  kiai?: string;
  keyPoint?: string;
}

export interface KataQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KendoKata {
  id: string;
  number: number;
  group: 'tachi' | 'kodachi';
  japaneseName: string;
  titleEs: string;
  uchidachiKamae: string;
  shidachiKamae: string;
  summary: string;
  keyLesson: string;
  steps: KataStep[];
  commonMistakes: string[];
  quiz: KataQuizQuestion[];
  image?: string;
  sequenceImage?: string;
}

export interface EtiquetteStep {
  title: string;
  command?: string;
  kana?: string;
  detail: string;
}

export interface EtiquetteGuide {
  id: string;
  title: string;
  japaneseTitle: string;
  subtitle: string;
  when: string;
  steps: EtiquetteStep[];
  tips?: string[];
  image?: string;
  diagram?: 'shinai' | 'bogu' | 'gear-tying';
}

export interface MasteryEntry {
  box: number; // 0..4
  nextReviewAt: number;
  correctCount: number;
  wrongCount: number;
  lastSeenAt: number;
}

export interface KendoStats {
  dailyStreak: number;
  lastPracticeDate: string | null;
  totalAnswered: number;
  totalCorrect: number;
  bestReflexStreak: number;
  bestNumberStreak: number;
}

export interface KendoPreferences {
  audioEnabled: boolean;
  speechRate: number;
}

export interface KendoProgressState {
  mastery: Record<string, MasteryEntry>;
  activeKataIds: string[];
  stats: KendoStats;
  preferences: KendoPreferences;
}
