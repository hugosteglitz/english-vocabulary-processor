export interface AIExplanation {
  // Word/Phrase fields
  pronunciation?: string;      // IPA + stress
  chineseMeaning?: string;
  englishExplanation?: string;
  chunks?: string[];           // Collocations
  wordFamily?: string[];       // Derived words
  exampleSentence?: string;
  contextExplanation?: string;

  // Long/Complex Sentence fields
  mainStructure?: string;      // 主干提取
  clauses?: string;            // 从句拆解
  logic?: string;              // 逻辑关系
  translation?: string;        // 中文顺译
  tips?: string;               // 理解提示
}

export interface HighlightRange {
  start: number;
  end: number;
  markedText: string;
  plainText: string;
}

export interface LearningItem {
  id: string;
  sourceFilePath: string;
  sourceFileName: string;
  titleHighlight: string;
  allHighlights: string[];
  otherHighlights: string[];
  contextRaw: string;
  contextClean: string;
  highlightRanges: HighlightRange[];
  aiExplanation?: AIExplanation;
}

export interface ReportSection {
  date: string;
  entries: string[];
}

export interface CLIArgs {
  currentNotePath: string;
  reportFilePath: string;
  currentDate?: string;
  contextMode: 'sentence' | 'paragraph' | 'sentence_then_paragraph';
}
