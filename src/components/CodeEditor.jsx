import Editor from '@monaco-editor/react'
import { LANG_MONACO } from '../constants'
import styles from './CodeEditor.module.css'

const NEURAL_THEME = {
  base: 'vs-dark',
  inherit: true,
  rules: [
    { token: 'comment',  foreground: '555d78', fontStyle: 'italic' },
    { token: 'keyword',  foreground: 'a78bfa' },
    { token: 'string',   foreground: '4ade80' },
    { token: 'number',   foreground: 'fbbf24' },
    { token: 'type',     foreground: '2dd4bf' },
    { token: 'function', foreground: '5b8def' },
  ],
  colors: {
    'editor.background':                '#0d0f14',
    'editor.foreground':                '#e8eaf0',
    'editorLineNumber.foreground':      '#2a2f3f',
    'editorLineNumber.activeForeground':'#555d78',
    'editor.lineHighlightBackground':   '#13161e',
    'editor.selectionBackground':       '#222738',
    'editorCursor.foreground':          '#5b8def',
    'editorIndentGuide.background':     '#1a1e28',
    'editorWidget.background':          '#13161e',
    'editorSuggestWidget.background':   '#13161e',
    'editorSuggestWidget.border':       '#2a2f3f',
    'scrollbarSlider.background':       '#2a2f3f',
    'scrollbarSlider.hoverBackground':  '#353c52',
  },
}

function beforeMount(monaco) {
  monaco.editor.defineTheme('neural', NEURAL_THEME)
}

export default function CodeEditor({ value, lang, onChange, editorRef }) {
  function handleMount(editor, monaco) {
    if (editorRef) editorRef.current = editor
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.dot} style={{ background: '#f87171' }} />
        <span className={styles.dot} style={{ background: '#fbbf24' }} />
        <span className={styles.dot} style={{ background: '#4ade80' }} />
        <span className={styles.filename}>main.{lang === 'cpp' ? 'cpp' : lang === 'typescript' ? 'ts' : lang === 'javascript' ? 'js' : lang}</span>
      </div>
      <Editor
        height="100%"
        language={LANG_MONACO[lang]}
        value={value}
        theme="neural"
        beforeMount={beforeMount}
        onMount={handleMount}
        onChange={onChange}
        options={{
          fontSize: 13,
          fontFamily: "'JetBrains Mono', monospace",
          fontLigatures: true,
          lineHeight: 22,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          padding: { top: 16, bottom: 16 },
          renderLineHighlight: 'line',
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          bracketPairColorization: { enabled: true },
          automaticLayout: true,
          tabSize: 2,
        }}
      />
    </div>
  )
}
