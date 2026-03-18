# 英语词汇处理专家 (通用 AI 智能体技能)

一套为 AI 原生 CLI 环境（Gemini CLI, Claude Code, OpenCode 等）打造的专家级自动化系统，将 Obsidian 中的阅读高亮瞬间转化为结构化、词典级的语言学习资产。

## 🚀 概述

**英语词汇处理专家** 是一个为“深度学习者”设计的协作式 AI 工作流。它通过对 Markdown 笔记执行“数字外科手术”，以学术级的精度进行词汇提取、深度分析和自动化组织，填补了从被动阅读到主动习得之间的鸿沟。

## ✨ 核心亮点

### 1. 专家人格：双轨解析逻辑
*   **词典编纂者模式（单词/短语）：** 提供标准 IPA 音标及重音标注（如 `per-SPEC-tive`）、地道词块搭配、词源拓展及词形还原。
*   **教育家模式（长难句）：** 自动识别复杂长句，提供主干提取、从句拆解、逻辑纽带分析以及“表达借鉴”可复用模板。

### 2. 手术级精度与安全
*   **物理行扫描：** 稳健的解析引擎，采用逐行扫描技术，确保汇总文档中的历史日期块数据永不被覆盖或删除。
*   **语境锁定：** 利用物理换行符锁定语境边界，彻底解决链接中的点号（如 `x.com`）干扰断句的顽疾。
*   **自动清洗：** 处理完成后自动移除源笔记中的 `==` 标记，保持正文纯净。

### 3. 知识生态深度集成
*   **Dataview 兼容：** 生成带有 `::` 内联字段和 `- [ ]` 任务语法的日志，使您的词汇库在 Obsidian 中完全可搜索、可追踪。
*   **双向链接：** 自动创建 `[[来源笔记]]` 链接，方便瞬间回溯学习语境。

## 🛠️ 安装步骤

### 1. 前提条件
*   **Node.js**: [下载并安装](https://nodejs.org/) (用于驱动核心逻辑引擎)。
*   **AI CLI 工具**: Gemini CLI, Claude Code, OpenCode, 或 CodeX CLI 之一。

### 2. 部署技能
将 `english-vocabulary-processor` 文件夹拷贝到您 CLI 对应的技能目录下：

| CLI 平台 | 技能存放路径 |
| :--- | :--- |
| **Gemini CLI** | `.gemini/skills/` |
| **OpenCode / Tyrion** | `.opencode/skills/` |
| **Claude Code** | `.claude/skills/` 或 `.agent/skills/` |
| **CodeX CLI** | `.codex/skills/` |

### 3. 初始化环境
```bash
cd 技能路径/english-vocabulary-processor/scripts
npm install
```

### 4. 配置路径
修改文件夹内的 `config.json`，设置您专属的 Obsidian 汇总文件路径：
```json
{
  "reportFilePath": "你的/Obsidian/路径/Vocabulary_Log.md"
}
```

## 📂 目录结构

```text
english-vocabulary-processor/
├── SKILL.md           # AI 核心指令与专家人格设定
├── config.json        # 用户路径配置文件
├── scripts/           # TypeScript 逻辑引擎
│   ├── package.json   # 依赖声明
│   └── src/           # 源代码
└── README_zh.md       # 中文文档
```

## 🔧 技术实现

本项目采用 **混合驱动方案 (Hybrid Agentic Approach)**:
1.  **确定性逻辑 (TypeScript)**: 负责文件 I/O、正则“手术”及物理行扫描，确保数据绝对安全。
2.  **概率性推理 (LLM)**: 扮演词典编纂者/教育家角色，根据提取的语境合成深度的语言学洞察。

## 📖 使用示例

直接对您的 AI 助手下达指令：
> “处理 `01_Inbox/我的笔记` 中的英语高亮”

## ⚖️ 开源协议
本项目采用 MIT 协议。详情请参阅 `LICENSE` 文件。
