import { useState, useRef, useEffect } from 'react'
import styles from './ChatPanel.module.css'

export default function ChatPanel({ messages, isThinking, onSend, onClear }) {
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  function handleSend() {
    if (!input.trim() || isThinking) return
    onSend(input.trim())
    setInput('')
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.headerTitle}>✦ AI Assistant</span>
        <button className={styles.clearBtn} onClick={onClear}>Clear</button>
      </div>

      <div className={styles.messages}>
        {messages.map((msg, i) => (
          <div key={i} className={`${styles.message} ${msg.role === 'user' ? styles.user : styles.assistant}`}>
            {msg.role === 'assistant' && (
              <div className={styles.avatar}>AI</div>
            )}
            <div className={`${styles.bubble} ${msg.isError ? styles.errorBubble : ''}`}>
              <MessageContent text={msg.text} />
            </div>
            {msg.role === 'user' && (
              <div className={`${styles.avatar} ${styles.userAvatar}`}>You</div>
            )}
          </div>
        ))}

        {isThinking && (
          <div className={`${styles.message} ${styles.assistant}`}>
            <div className={styles.avatar}>AI</div>
            <div className={styles.bubble}>
              <div className={styles.thinking}>
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className={styles.inputRow}>
        <textarea
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask about your code… (Enter to send)"
          rows={2}
          disabled={isThinking}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!input.trim() || isThinking}
        >
          ↑
        </button>
      </div>
    </div>
  )
}

// Renders markdown-like code blocks inside messages
function MessageContent({ text }) {
  if (!text) return null

  const parts = text.split(/(```[\s\S]*?```)/g)

  return (
    <div>
      {parts.map((part, i) => {
        if (part.startsWith('```')) {
          const lines = part.slice(3, -3).split('\n')
          const lang = lines[0].trim()
          const code = lines.slice(1).join('\n')
          return (
            <pre key={i} className={styles.codeBlock}>
              {lang && <div className={styles.codeLang}>{lang}</div>}
              <code>{code}</code>
            </pre>
          )
        }
        // Render inline `code`
        const inlineParts = part.split(/(`[^`]+`)/g)
        return (
          <span key={i}>
            {inlineParts.map((p, j) =>
              p.startsWith('`') && p.endsWith('`')
                ? <code key={j} className={styles.inlineCode}>{p.slice(1, -1)}</code>
                : <span key={j}>{p}</span>
            )}
          </span>
        )
      })}
    </div>
  )
}
