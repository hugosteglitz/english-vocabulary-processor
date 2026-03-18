# English Vocabulary Processor (Universal AI Skill)

An expert-grade automation system for AI-native CLI environments (Gemini CLI, Claude Code, OpenCode, etc.) to transform Obsidian reading highlights into structured, dictionary-level linguistic assets.

## 🚀 Overview

**English Vocabulary Processor** is a collaborative AI workflow designed for the "Deep Learner." It bridges the gap between passive reading and active acquisition by performing "digital surgery" on your Markdown notes—extracting, analyzing, and organizing vocabulary with academic precision.

## ✨ Key Features

### 1. Expert Persona: Dual-Mode Analysis
*   **Lexicographer Mode (Words/Phrases):** Provides standard IPA with syllable stress breakdown (e.g., `per-SPEC-tive`), authentic collocations, etymology, and lemmatization.
*   **Educator Mode (Complex Sentences):** Automatically detects long sentences to provide syntactic trunk extraction, clause decomposition, logic analysis, and reusable "steal the structure" templates.

### 2. Surgical Safety & Precision
*   **Physical Line Scanning:** A robust parsing engine that scans files line-by-line to ensure historical data blocks (categorized by date) are never overwritten or deleted.
*   **Contextual Locking:** Uses physical line-breaks to lock context boundaries, preventing URL dots (e.g., `x.com`) from breaking sentence recognition.
*   **Auto-Cleaning:** Safely removes `==` markers from source notes after processing, keeping your original text pristine.

### 3. Knowledge Ecosystem Integration
*   **Dataview Ready:** Generates logs with `::` inline fields and `- [ ]` task syntax for effortless searching and tracking within Obsidian.
*   **Bi-directional Linking:** Automatically creates `[[Source Note]]` links for instant context recovery.

## 🛠️ Installation

### 1. Prerequisites
*   **Node.js**: [Download & Install](https://nodejs.org/) (Required for the logic engine).
*   **AI CLI**: Gemini CLI, Claude Code, OpenCode, or CodeX CLI.

### 2. Setup
Clone or copy this folder into your CLI's specific skill directory:

| CLI Platform | Skills Directory Path |
| :--- | :--- |
| **Gemini CLI** | `.gemini/skills/` |
| **OpenCode / Tyrion** | `.opencode/skills/` |
| **Claude Code** | `.claude/skills/` or `.agent/skills/` |
| **CodeX CLI** | `.codex/skills/` |

### 3. Initialize
```bash
cd path/to/english-vocabulary-processor/scripts
npm install
```

### 4. Configure
Edit `config.json` to set your centralized vocabulary log path:
```json
{
  "reportFilePath": "path/to/your/Obsidian/English_Log.md"
}
```

## 📂 Structure

```text
english-vocabulary-processor/
├── SKILL.md           # AI Core Instructions & Personas
├── config.json        # User Path Configuration
├── scripts/           # TypeScript Logic Engine
│   ├── package.json   # Dependencies
│   └── src/           # Source Code
└── README.md          # Documentation
```

## 🔧 Technical Implementation

This project uses a **Hybrid Agentic Approach**:
1.  **Deterministic Logic (TypeScript)**: Handles file I/O, regex-based "surgery," and physical line scanning to ensure data integrity.
2.  **Probabilistic Reasoning (LLM)**: Acts as the Lexicographer/Educator to synthesize deep linguistic insights from the extracted context.

## 📖 Usage

Simply prompt your AI assistant:
> *"Process English highlights in `01_Inbox/my-article`"*

## ⚖️ License
Distributed under the MIT License. See `LICENSE` for more information.
