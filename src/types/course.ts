export type UnitId = 'dwm' | 'da' | 'kbs' | 'sec' | 'ds' | 'ftse';

export type DiagramId =
  | 'dwm-schema'
  | 'dwm-olap'
  | 'dwm-etl'
  | 'da-confusion'
  | 'da-kmeans'
  | 'da-regression'
  | 'da-roc'
  | 'da-normal'
  | 'kbs-arch'
  | 'kbs-chaining'
  | 'kbs-logic'
  | 'sinai-schema'
  | 'dwm-3tier'
  | 'dwm-kdd'
  | 'dwm-snowflake'
  | 'kbs-semnet'
  | 'kbs-graph';

export interface HotTopic {
  topic: string;
  count: number;
  totalPapers: number;
  papers: string[];
  priority: 'critical' | 'high' | 'medium';
  tip: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface FormulaCard {
  name: string;
  expression: string;
  note: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface StudyModule {
  id: string;
  title: string;
  subtitle: string;
  highYield?: boolean;
  summary: string;
  keyPoints: {
    heading: string;
    bullets: string[];
  }[];
  comparisons?: ComparisonTable[];
  formulas?: FormulaCard[];
  codeBlock?: {
    title: string;
    language: string;
    code: string;
  };
  workedExample?: WorkedExample;
  diagramId?: DiagramId;
  videoUrl?: string;
  videoPoster?: string;
  videoDuration?: string;
}

export interface PastQuestion {
  id: string;
  source: string;
  marks: number;
  topic: string;
  frequency?: string;
  question: string;
  dataTable?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  dataChips?: {
    label: string;
    values: string[];
  };
  parts?: string[];
  modelAnswer: string[];
  diagramId?: DiagramId;
}

export interface Flashcard {
  id: string;
  topic: string;
  highYield?: boolean;
  front: string;
  back: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseUnit {
  id: UnitId;
  code: string;
  name: string;
  shortName: string;
  phase: 1 | 2 | 3 | 4;
  ready: boolean;
  examDateISO: string;
  examDateLabel: string;
  examTimeLabel: string;
  venue: string;
  accent: string;
  accentSoft: string;
  paperCount: number;
  noteCount: number;
  examFormat: string;
  studyTip: string;
  hotTopics: HotTopic[];
  modules: StudyModule[];
  pastQuestions: PastQuestion[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export interface DayPlan {
  day: string;
  date: string;
  focus: string;
  unitIds: UnitId[];
  tasks: string[];
  badge: string;
}

export type NodeStatus = 'todo' | 'progress' | 'done';

export type CardRating = 'again' | 'good' | 'mastered';

export const STUDY_TABS = ['notes', 'papers', 'flashcards', 'quiz'] as const;
export type StudyTab = (typeof STUDY_TABS)[number];
