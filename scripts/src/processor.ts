import * as path from 'path';
import { LearningItem, HighlightRange } from './types';
import { extractHighlights, getSentenceAt } from './markdown';

export function groupHighlightsBySentence(content: string, sourcePath: string): LearningItem[] {
  const highlights = extractHighlights(content);
  const fileName = path.basename(sourcePath);
  
  const items: LearningItem[] = [];
  const processedHighlights = new Set<number>();

  for (let i = 0; i < highlights.length; i++) {
    if (processedHighlights.has(i)) continue;

    const firstHighlight = highlights[i];
    const sentence = getSentenceAt(content, firstHighlight.start, firstHighlight.end);
    
    // 找出所有位于本句边界内的其他高亮
    const sentenceHighlights: HighlightRange[] = [];
    
    for (let j = 0; j < highlights.length; j++) {
      const h = highlights[j];
      // 如果高亮的起始位置在句子范围内，则将其归并
      if (h.start >= sentence.start && h.start < sentence.end) {
        sentenceHighlights.push(h);
        processedHighlights.add(j);
      }
    }

    // 确保合并后的句子真正完整（涵盖该句中所有高亮，防止多高亮错位）
    // 特别是当多个高亮分散时，取它们的最小起始和最大结束
    const firstH = sentenceHighlights[0];
    const lastH = sentenceHighlights[sentenceHighlights.length - 1];
    const finalSentence = getSentenceAt(content, firstH.start, lastH.end);

    // 计算清洗后的上下文（去掉所有 ==）
    const sortedRanges = [...sentenceHighlights].sort((a, b) => b.start - a.start);
    let contextClean = finalSentence.text;
    for (const h of sortedRanges) {
      const relStart = h.start - finalSentence.start;
      const relEnd = h.end - finalSentence.start;
      // 这里的边界检查以防万一
      if (relStart >= 0 && relEnd <= contextClean.length) {
        contextClean = contextClean.slice(0, relStart) + h.plainText + contextClean.slice(relEnd);
      }
    }

    items.push({
      id: `${fileName}-${firstHighlight.start}`,
      sourceFilePath: sourcePath,
      sourceFileName: fileName,
      titleHighlight: firstHighlight.plainText,
      allHighlights: sentenceHighlights.map(h => h.plainText),
      otherHighlights: sentenceHighlights.slice(1).map(h => h.plainText),
      contextRaw: finalSentence.text.trim(),
      contextClean: contextClean.trim(),
      highlightRanges: sentenceHighlights,
    });
  }

  return items;
}

export function updateSourceFile(content: string, items: LearningItem[]): string {
  const rangesToClean: HighlightRange[] = [];
  for (const item of items) {
    rangesToClean.push(...item.highlightRanges);
  }
  rangesToClean.sort((a, b) => b.start - a.start);

  let newContent = content;
  for (const range of rangesToClean) {
    newContent = newContent.slice(0, range.start) + range.plainText + newContent.slice(range.end);
  }

  return newContent;
}
