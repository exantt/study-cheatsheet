export type Locale = 'ru' | 'en' | 'tr';

export type SubjectId = 'difeq' | 'thermodynamics';

export type SubjectStatus = 'ready' | 'coming-soon';

export type FlowchartLayout = 'tree' | 'sequence';

export interface SubjectMeta {
  id: SubjectId;
  status: SubjectStatus;
  layout: FlowchartLayout;
  hasContinuation?: boolean;
  accentColor: string;
  mark: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  searchPlaceholder?: Record<Locale, string>;
  cardGeneralFormLabel?: Record<Locale, string>;
  rootSubtitle?: Record<Locale, string>;
  textbookAttribution?: Record<Locale, string>;
  plannedModules?: Record<Locale, string[]>;
}

export type BranchId = string;

export interface Branch {
  id: BranchId;
  title: string;
  subtitleEn: string;
  accentColor: string;
  lectureRange: string;
  stepNumber?: number;
}

export interface ExampleStep {
  title: string;
  math?: string;
  explanation: string;
}

export interface PropertyTableDef {
  id: string;
  bookCode: string;
  bookTitle: string;
  title: Record<Locale, string>;
  subHeader?: string;
  columns: string[];
  rows: string[][];
  footnote?: Record<Locale, string>;
}

export interface ExampleTableRef {
  tableId: string;
  highlightKeys: string[];
  contextRows?: number;
  caption?: string;
}

export interface WorkedExample {
  id: string;
  source: string;
  problem: string;
  problemMath: string;
  steps: ExampleStep[];
  answerMath: string;
  note?: string;
  tableRefs?: ExampleTableRef[];
}

export interface TheoryBlock {
  heading: string;
  body: string;
  formula?: string;
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    kind: 'tip' | 'warning';
    text: string;
  };
}

export interface Topic {
  id: string;
  branchId: BranchId;
  title: string;
  titleEn: string;
  totalLectureExamples: number;
  generalFormLatex: string;
  previewExampleLatex: string;
  shortHint: string;
  algorithm: string[];
  theory: TheoryBlock[];
  examples: WorkedExample[];
}

export interface CourseData {
  branches: Branch[];
  topics: Topic[];
  topicsByBranch: Record<BranchId, Topic[]>;
  propertyTables?: Record<string, PropertyTableDef>;
}

export interface UIStrings {
  pageTitleSuffix: string;
  appSubtitle: string;
  subjectSwitcherAria: string;
  subjectDropdownLabel: string;
  subjectComingSoonBadge: string;
  placeholderStatusBadge: string;
  placeholderPlannedHeading: string;
  placeholderBackToSubject: string;
  navHint: string;
  rootNodeTitle: string;
  rootNodeSubtitle: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchClearAria: string;
  cardGeneralForm: string;
  cardExample: string;
  cardOpenHint: string;
  zoomIn: string;
  zoomOut: string;
  zoomReset: string;
  fitToView: string;
  zoomControlsAria: string;
  languageLabel: string;
  modalClose: string;
  modalBackToMap: string;
  modalTocAria: string;
  modalAlgorithmTitle: string;
  modalTheoryTitle: string;
  modalExamplesTitle: string;
  modalExamplesQuickJump: (count: number) => string;
  modalExampleLabel: string;
  modalExampleOf: (shown: number, total: number) => string;
  modalMoreExamplesNote: (remaining: number) => string;
  modalAnswerLabel: string;
  modalSourceLabel: string;
  modalCollapseAll: string;
  modalExpandAll: string;
  modalShowSolution: string;
  modalHideSolution: string;
  modalShowTables: (count: number) => string;
  modalHideTables: string;
  modalTablesHeading: string;
  modalTablesHighlightNote: string;
  modalPrevTopic: string;
  modalNextTopic: string;
  modalTipLabel: string;
  modalWarningLabel: string;
  branchTopicsCount: (count: number) => string;
}
