import * as fs from 'fs';
import * as path from 'path';
import { CLIArgs, LearningItem, AIExplanation } from './types';
import { groupHighlightsBySentence, updateSourceFile } from './processor';
import { updateReport } from './report';

/**
 * 动态加载配置文件
 */
function loadConfig() {
  // 寻找 config.json (支持在 src 同级或项目根目录)
  const possiblePaths = [
    path.join(__dirname, '../config.json'),
    path.join(process.cwd(), '.gemini/skills/english-vocabulary-processor/config.json'),
    path.join(process.cwd(), '00_System/EnglishProcessor/config.json'),
  ];

  for (const configPath of possiblePaths) {
    if (fs.existsSync(configPath)) {
      try {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        if (config.reportFilePath) return config;
      } catch (e) {
        console.warn(`Warning: Failed to parse config at ${configPath}`);
      }
    }
  }
  
  // 默认回退（保持健壮性）
  return { reportFilePath: '01_Inbox/Vocabulary/Vocabulary_Current.md' };
}

async function mockExplain(item: LearningItem): Promise<AIExplanation> {
  return {
    chineseMeaning: 'TODO (AI Placeholder)',
    englishExplanation: 'TODO (AI Placeholder)',
    contextExplanation: 'TODO (AI Placeholder)',
  };
}

function getTodayString(): string {
  const date = new Date();
  const yy = date.getFullYear().toString().slice(-2);
  const mm = (date.getMonth() + 1).toString().padStart(2, '0');
  const dd = date.getDate().toString().padStart(2, '0');
  return `${yy}${mm}${dd}`;
}

export async function runProcessor(args: CLIArgs) {
  let { currentNotePath, reportFilePath } = args;
  const dateStr = args.currentDate || getTodayString();
  const config = loadConfig();

  // 1. 如果命令行未提供路径，使用 config.json 中的路径
  if (!reportFilePath) {
    reportFilePath = config.reportFilePath;
  }

  // 2. 自动补全 .md 扩展名
  if (!currentNotePath.toLowerCase().endsWith('.md')) {
    currentNotePath += '.md';
  }
  if (!reportFilePath.toLowerCase().endsWith('.md')) {
    reportFilePath += '.md';
  }

  const absoluteNotePath = path.resolve(currentNotePath);
  const absoluteReportPath = path.resolve(reportFilePath);

  if (!fs.existsSync(absoluteNotePath)) {
    throw new Error(`Current note not found: ${absoluteNotePath}`);
  }

  const content = fs.readFileSync(absoluteNotePath, 'utf-8');
  const items = groupHighlightsBySentence(content, absoluteNotePath);
  
  if (items.length === 0) {
    return {
      success: true,
      sourceFileName: path.basename(absoluteNotePath),
      itemsProcessed: 0,
      message: 'No highlights found.'
    };
  }

  for (const item of items) {
    item.aiExplanation = await mockExplain(item);
  }

  let reportContent = '';
  if (fs.existsSync(absoluteReportPath)) {
    reportContent = fs.readFileSync(absoluteReportPath, 'utf-8');
  }
  const updatedReportContent = updateReport(reportContent, items, dateStr);
  
  const reportDir = path.dirname(absoluteReportPath);
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }
  fs.writeFileSync(absoluteReportPath, updatedReportContent, 'utf-8');

  const updatedSourceContent = updateSourceFile(content, items);
  fs.writeFileSync(absoluteNotePath, updatedSourceContent, 'utf-8');

  return {
    success: true,
    sourceFileName: path.basename(absoluteNotePath),
    dateSection: dateStr,
    itemsProcessed: items.length,
    itemsWritten: items.length,
    sourceFileUpdated: true,
    reportFilePath: absoluteReportPath,
    items,
    warnings: []
  };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.error('Usage: ts-node src/index.ts <currentNotePath> [reportFilePath] [date]');
    process.exit(1);
  }

  const cliArgs: CLIArgs = {
    currentNotePath: args[0],
    reportFilePath: args[1],
    currentDate: args[2],
    contextMode: 'sentence_then_paragraph'
  };

  runProcessor(cliArgs)
    .then(result => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch(err => {
      console.error('Error:', err.message);
      process.exit(1);
    });
}
