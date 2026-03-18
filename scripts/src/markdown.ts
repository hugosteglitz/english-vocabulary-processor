import { HighlightRange } from './types';

export function getIgnoreRegions(content: string) {
  const regions: Array<{ start: number; end: number }> = [];

  // YAML frontmatter: 必须从最开始匹配
  const yamlMatch = content.match(/^---\r?\n[\s\S]*?\r?\n---/);
  if (yamlMatch) {
    regions.push({ start: 0, end: yamlMatch[0].length });
  }

  // Fenced code blocks
  const codeBlockRegex = /```[\s\S]*?```/g;
  let match;
  while ((match = codeBlockRegex.exec(content)) !== null) {
    regions.push({ start: match.index, end: match.index + match[0].length });
  }

  // Inline code
  const inlineCodeRegex = /`[^`]*`/g;
  while ((match = inlineCodeRegex.exec(content)) !== null) {
    regions.push({ start: match.index, end: match.index + match[0].length });
  }

  // Math blocks
  const mathBlockRegex = /\$\$[\s\S]*?\$\$/g;
  while ((match = mathBlockRegex.exec(content)) !== null) {
    regions.push({ start: match.index, end: match.index + match[0].length });
  }

  return regions;
}

export function isInsideIgnore(index: number, regions: Array<{ start: number; end: number }>) {
  return regions.some(r => index >= r.start && index < r.end);
}

export function extractHighlights(content: string): HighlightRange[] {
  const regions = getIgnoreRegions(content);
  const highlights: HighlightRange[] = [];
  const highlightRegex = /==([^=\n]+)==/g;

  let match;
  while ((match = highlightRegex.exec(content)) !== null) {
    if (!isInsideIgnore(match.index, regions)) {
      highlights.push({
        start: match.index,
        end: match.index + match[0].length,
        markedText: match[0],
        plainText: match[1],
      });
    }
  }

  return highlights;
}

/**
 * 改进的断句逻辑：
 * 1. 首先锁定当前物理行（不允许跨行）
 * 2. 在物理行内根据 [.!?。！？] 加 空格/结束 寻找边界
 */
export function getSentenceAt(content: string, index: number, hEnd: number) {
  // 1. 锁定段落边界（最近的换行符）
  let pStart = content.lastIndexOf('\n', index) + 1;
  let pEnd = content.indexOf('\n', hEnd);
  if (pEnd === -1) pEnd = content.length;

  const paragraph = content.slice(pStart, pEnd);
  
  // 相对位置
  const relIndex = index - pStart;
  const relHEnd = hEnd - pStart;

  // 2. 在段落内找句子边界
  const before = paragraph.slice(0, relIndex);
  const after = paragraph.slice(relHEnd);

  // 向前找：[.!?。！？]\s 或 起始
  const startMatch = before.match(/([.!?。！？]\s+|^)[^.!?。！？]*$/);
  let sStart = 0;
  if (startMatch) {
    sStart = before.length - startMatch[0].length + (startMatch[1] ? startMatch[1].length : 0);
  }

  // 向后找：[.!?。！？](\s|$) 或 结束
  const endMatch = after.match(/^[^.!?。！？]*([.!?。！？](\s|$)|$)/);
  let sEnd = paragraph.length;
  if (endMatch) {
    sEnd = relHEnd + endMatch[0].length;
  }

  let text = paragraph.slice(sStart, sEnd).trim();
  
  // 清洗标题标记
  text = text.replace(/^#+\s+/, '');

  return {
    start: pStart + sStart,
    end: pStart + sEnd,
    text: text
  };
}
