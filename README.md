# NeuralIDE — AI-Powered Code Editor

A full-featured AI IDE built with React, Monaco Editor, Piston API, and Claude AI.

## Features

- **Monaco Editor** — VS Code's editor engine with syntax highlighting for 7 languages
- **Code Execution** — Run code via Piston API (Python, JavaScript, Java, C++, Go, Rust, TypeScript)
- **AI Optimization** — Claude analyzes your code for bugs, performance issues, and style problems
- **Code Visualization** — AI generates flow diagrams and structure analysis
- **Apply Optimizations** — One click to apply AI-suggested improvements to your editor

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your API key

```bash
cp .env.example .env
```

Open `.env` and add your Anthropic API key:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

Get your key at: https://console.anthropic.com/

### 3. Run the dev server

```bash
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── TopBar.jsx          # Language selector + action buttons
│   ├── CodeEditor.jsx      # Monaco Editor wrapper
│   ├── OutputPanel.jsx     # Code execution output
│   ├── AIPanel.jsx         # AI review + optimized code
│   ├── VizPanel.jsx        # Flow diagram + structure analysis
│   └── StatusBar.jsx       # Bottom status bar
├── hooks/
│   ├── useCodeRunner.js    # Piston API integration
│   ├── useAIOptimizer.js   # Claude API for code review
│   └── useVisualizer.js    # Claude API for visualization
├── constants.js            # Languages, sample code
├── App.jsx                 # Root component
└── index.css               # Global design tokens
```

## Supported Languages

| Language   | Runner     | Version  |
|------------|------------|----------|
| Python     | Piston API | 3.10     |
| JavaScript | Piston API | Node 18  |
| Java       | Piston API | 15       |
| C++        | Piston API | GCC 10   |
| Go         | Piston API | 1.16     |
| Rust       | Piston API | 1.50     |
| TypeScript | Piston API | 5.0      |

## Phase 2 Roadmap

- [ ] Monaco diff editor (before/after comparison)
- [ ] Streaming AI responses (real-time typing effect)
- [ ] Multi-file project support with file tree
- [ ] AI-powered inline autocomplete
- [ ] D3.js AST visualizer
- [ ] Git diff integration
- [ ] Collaborative editing via WebSockets

## Tech Stack

- **React 18** + Vite
- **@monaco-editor/react** — Monaco Editor
- **Piston API** (emkc.org) — Free code execution
- **Claude API** (Anthropic) — AI optimization + visualization
- **CSS Modules** — Scoped styling
