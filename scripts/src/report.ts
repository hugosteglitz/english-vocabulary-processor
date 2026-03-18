import { LearningItem } from './types';
import * as path from 'path';

interface ReportData {
  preamble: string;
  sections: Map<string, string>; // date -> content
  dateOrder: string[];
}

export function parseReportRobust(content: string): ReportData {
  const sections = new Map<string, string>();
  const dateOrderSet = new Set<string>();
  const lines = content.split(/\r?\n/);
  
  let preambleLines: string[] = [];
  let currentDate: string | null = null;
  let currentBlock: string[] = [];

  for (const line of lines) {
    const dateMatch = line.match(/^## (\d{6})/);
    if (dateMatch) {
      if (currentDate) {
        sections.set(currentDate, currentBlock.join('\n').trim());
      } else {
        preambleLines = [...currentBlock];
      }
      currentDate = dateMatch[1];
      dateOrderSet.add(currentDate);
      currentBlock = [];
    } else {
      currentBlock.push(line);
    }
  }

  if (currentDate) {
    sections.set(currentDate, currentBlock.join('\n').trim());
  } else if (preambleLines.length === 0) {
    preambleLines = [...currentBlock];
  }

  return { 
    preamble: preambleLines.join('\n').trim() ? preambleLines.join('\n').trim() + '\n\n' : '# English Learning Extracts\n\n', 
    sections, 
    dateOrder: Array.from(dateOrderSet) 
  };
}

export function renderItem(item: LearningItem): string {
  const sourceNameWithoutExt = path.basename(item.sourceFileName, '.md');

  const highlightTasks = item.allHighlights.map((h, index) => {
    const role = index === 0 ? 'primary' : 'secondary';
    
    // 启发式判断：单词/词组 vs 长难句
    const wordCount = h.trim().split(/\s+/).length;
    const isSentence = wordCount >= 5 || h.includes(',') || h.includes(';');

    if (isSentence) {
      // 完美对齐“长难句”字段
      return `- [ ] ${h} [stage:: new] [group:: ${item.titleHighlight}] [role:: ${role}]
  - 意群拆解:: TODO
  - 核心骨架:: TODO
  - 逻辑纽带:: TODO
  - 专业顺译:: TODO
  - 表达借鉴:: TODO`;
    } else {
      // 完美对齐“单词/短语”字段
      return `- [ ] ${h} [stage:: new] [group:: ${item.titleHighlight}] [role:: ${role}]
  - 音标与发音:: TODO
  - 权威释义:: TODO
  - 语境剖析:: TODO
  - 高频搭配:: TODO
  - 词源与拓展:: TODO
  - 语料库例句:: TODO`;
    }
  }).join('\n');

  return `### ${item.titleHighlight}
- 来源:: [[${sourceNameWithoutExt}]]
- 原句:: ${item.contextClean}

${highlightTasks}`;
}

export function updateReport(content: string, newItems: LearningItem[], date: string): string {
  const data = parseReportRobust(content);
  const newEntriesText = newItems.map(renderItem).join('\n\n');

  const existingContent = data.sections.get(date) || '';
  const updatedSectionContent = existingContent 
    ? newEntriesText + '\n\n' + existingContent 
    : newEntriesText;
  
  data.sections.set(date, updatedSectionContent);

  const finalOrder = Array.from(new Set([date, ...data.dateOrder]));
  finalOrder.sort((a, b) => parseInt(b) - parseInt(a));

  let result = data.preamble;
  for (const d of finalOrder) {
    const blockContent = data.sections.get(d);
    result += `## ${d}\n\n${blockContent}\n\n`;
  }

  return result.trim() + '\n';
}
