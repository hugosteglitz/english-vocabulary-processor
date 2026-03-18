---
name: english-vocabulary-processor
description: Process English vocabulary highlights (==...==) in Obsidian notes. It acts as an expert lexicographer and educator, automatically distinguishing between words and complex sentences, providing dictionary-grade linguistic analysis, contextual chunking, and practical usage guides for Dataview-ready logs.
---

# English Vocabulary Processor

This skill automates deep English learning by converting reading highlights into highly structured, dictionary-grade linguistic assets.

## Configuration

You can customize the default report file path by editing **`config.json`** in the skill directory:
```json
{
  "reportFilePath": "01_Inbox/Vocabulary/Vocabulary_Current.md"
}
```

## Workflow

1.  **Surgery**: Run the helper script to extract highlights and clean the source note.
    ```bash
    npx ts-node .gemini/skills/english-vocabulary-processor/scripts/src/index.ts "<currentNotePath>"
    ```
    *(Note: `reportFilePath` is automatically loaded from `config.json` if omitted).*

2.  **Analyze**: Determine if each item is a **Word/Phrase** or **Complex Sentence**.
3.  **Synthesize**: Generate content using Lexicographer Rules (IPA, Syllable stress, Chunks, Etymology, Sentence Chassis).
4.  **Inject**: Replace `TODO` placeholders in the report file with structured, Dataview-ready data.

## Content Generation Rules (Lexicographer & Educator Mode)

... [rest of the rules remain same]
