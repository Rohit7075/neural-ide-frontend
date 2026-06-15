import styles from './ComplexityPanel.module.css'

const RATING_COLOR = {
  excellent: 'var(--green)',
  good:      '#86efac',
  fair:      'var(--amber)',
  poor:      'var(--red)',
}

const SMELL_ICONS = {
  nested_loops:   '🔄',
  redundant_code: '♻️',
  magic_number:   '🔮',
  long_function:  '📏',
  dead_code:      '💀',
  global_state:   '🌐',
}

export default function ComplexityPanel({ complexityResult, error, isAnalyzing }) {
  if (isAnalyzing) {
    return (
      <div className={styles.panel}>
        <div className={styles.loading}>
          <div className={styles.dots}><span /><span /><span /></div>
          <p>Analyzing complexity…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.panel}>
        <div className={styles.section}>
          <p className={styles.errorText}>⚠ {error}</p>
        </div>
      </div>
    )
  }

  if (!complexityResult) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>⚡</div>
        <p>Click "Complexity" to analyze Big O and code smells</p>
      </div>
    )
  }

  const { overall = {}, functions = [], smells = [], interview_tip } = complexityResult

  return (
    <div className={styles.panel}>

      {/* Overall */}
      <div className={styles.section}>
        <div className={styles.sectionTitle} style={{ color: 'var(--teal)' }}>⚡ Overall Complexity</div>
        <div className={styles.overallGrid}>
          <div className={styles.bigO}>
            <div className={styles.bigOVal}>{overall.time || '—'}</div>
            <div className={styles.bigOLabel}>Time</div>
          </div>
          <div className={styles.bigO}>
            <div className={styles.bigOVal}>{overall.space || '—'}</div>
            <div className={styles.bigOLabel}>Space</div>
          </div>
          <div className={styles.bigO}>
            <div className={styles.bigOVal} style={{ color: RATING_COLOR[overall.rating], fontSize: 14, textTransform: 'capitalize' }}>
              {overall.rating || '—'}
            </div>
            <div className={styles.bigOLabel}>Rating</div>
          </div>
        </div>
        {overall.summary && <p className={styles.summary}>{overall.summary}</p>}
      </div>

      {/* Per function breakdown */}
      {functions.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle} style={{ color: 'var(--accent)' }}>🔍 Function Breakdown</div>
          {functions.map((fn, i) => (
            <div key={i} className={styles.fnRow}>
              <div className={styles.fnHeader}>
                <span className={styles.fnName}>{fn.name}</span>
                <span className={styles.fnBadge} style={{ background: 'rgba(91,141,239,0.15)', color: 'var(--accent)' }}>{fn.time}</span>
                <span className={styles.fnBadge} style={{ background: 'rgba(45,212,191,0.15)', color: 'var(--teal)' }}>space {fn.space}</span>
              </div>
              {fn.reason && <p className={styles.fnReason}>{fn.reason}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Code smells */}
      <div className={styles.section}>
        <div className={styles.sectionTitle} style={{ color: 'var(--amber)' }}>🧪 Code Smells</div>
        {smells.length === 0 ? (
          <p className={styles.noSmells}>✓ No code smells detected — clean code!</p>
        ) : (
          smells.map((s, i) => (
            <div key={i} className={styles.smellItem}>
              <span className={styles.smellIcon}>{SMELL_ICONS[s.type] || '⚠'}</span>
              <div>
                <div className={styles.smellType}>{s.type?.replace(/_/g, ' ').toUpperCase()}</div>
                <div className={styles.smellDesc}>{s.description}</div>
                {s.line_hint && <div className={styles.smellHint}>📍 {s.line_hint}</div>}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Interview tip */}
      {interview_tip && (
        <div className={styles.section} style={{ borderColor: 'rgba(167,139,250,0.3)', background: 'rgba(167,139,250,0.05)' }}>
          <div className={styles.sectionTitle} style={{ color: 'var(--purple)' }}>💼 Interview Tip</div>
          <p className={styles.tip}>{interview_tip}</p>
        </div>
      )}
    </div>
  )
}
