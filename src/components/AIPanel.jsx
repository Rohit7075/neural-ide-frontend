import styles from './AIPanel.module.css'

const ISSUE_ICONS = { bug: '🐛', perf: '⚡', style: '✏️', security: '🔒' }
const ISSUE_COLORS = { bug: 'var(--red)', perf: 'var(--amber)', style: 'var(--accent)', security: 'var(--purple)' }

export default function AIPanel({ aiResult, error, isOptimizing, onApply }) {
  if (isOptimizing) {
    return (
      <div className={styles.panel}>
        <div className={styles.loading}>
          <div className={styles.loadingDots}>
            <span /><span /><span />
          </div>
          <p>Claude is reviewing your code…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.panel}>
        <div className={styles.section}>
          <div className={styles.sectionTitle} style={{ color: 'var(--red)' }}>⚠ Error</div>
          <p className={styles.errorText}>{error}</p>
          <p className={styles.hint}>Make sure VITE_ANTHROPIC_API_KEY is set in your .env file.</p>
        </div>
      </div>
    )
  }

  if (!aiResult) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>✦</div>
        <p>Click "AI Optimize" to analyze your code</p>
      </div>
    )
  }

  const { issues = [], optimized_code, explanation } = aiResult
  const previewLines = optimized_code?.split('\n').slice(0, 10).join('\n')
  const hasMore = (optimized_code?.split('\n').length || 0) > 10

  return (
    <div className={styles.panel}>
      {/* Issues */}
      <div className={styles.section}>
        <div className={styles.sectionTitle} style={{ color: 'var(--amber)' }}>⚠ Issues found</div>
        {issues.length === 0 ? (
          <div className={styles.noIssues}>✓ No major issues — code looks good!</div>
        ) : (
          issues.map((issue, i) => (
            <div key={i} className={styles.issueItem}>
              <span className={styles.issueIcon}>{ISSUE_ICONS[issue.type] || '•'}</span>
              <div>
                <span className={styles.issueType} style={{ color: ISSUE_COLORS[issue.type] || 'var(--amber)' }}>
                  {issue.type?.toUpperCase()}
                </span>
                <span className={styles.issueDesc}> — {issue.description}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Optimized code */}
      {optimized_code && (
        <div className={styles.section}>
          <div className={styles.sectionTitle} style={{ color: 'var(--green)' }}>✦ Optimized code</div>
          <pre className={styles.codePreview}>
            {previewLines}
            {hasMore && '\n…'}
          </pre>
          <button className={styles.applyBtn} onClick={() => onApply(optimized_code)}>
            ↑ Apply optimized code to editor
          </button>
        </div>
      )}

      {/* Explanation */}
      {explanation && (
        <div className={styles.section}>
          <div className={styles.sectionTitle} style={{ color: 'var(--accent)' }}>💡 Explanation</div>
          <p className={styles.explanation}>{explanation}</p>
        </div>
      )}
    </div>
  )
}
