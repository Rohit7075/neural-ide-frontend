import styles from './OutputPanel.module.css'

export default function OutputPanel({ result, stdin, onStdinChange, onExplainError, isExplaining, explanation, onApplyFix }) {
  const hasError = !!result?.stderr
  const hasOutput = !!result?.stdout

  return (
    <div className={styles.panel}>

      {/* STDIN INPUT */}
      <div>
        <div className={styles.label}>stdin <span className={styles.labelHint}>(input for your program)</span></div>
        <textarea
          className={styles.stdinBox}
          value={stdin}
          onChange={e => onStdinChange(e.target.value)}
          placeholder="Type program input here before running…"
          rows={2}
          spellCheck={false}
        />
      </div>

      {!result && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>▶</div>
          <p>Run your code to see output here</p>
        </div>
      )}

      {result && (
        <div className={styles.statsRow}>
          <StatCard label="Exec time" value={result.time} />
          <StatCard label="Memory"    value={result.memory} />
          <StatCard label="Exit code" value={String(result.exitCode)}
            color={result.exitCode === 0 ? 'var(--green)' : 'var(--red)'} />
        </div>
      )}

      {result && hasOutput && (
        <div>
          <div className={styles.label}>stdout</div>
          <pre className={`${styles.outputBox} ${styles.success}`}>{result.stdout}</pre>
        </div>
      )}

      {result && !hasOutput && !hasError && (
        <div>
          <div className={styles.label}>stdout</div>
          <pre className={styles.outputBox}>(no output)</pre>
        </div>
      )}

      {result && hasError && (
        <div>
          <div className={styles.errorHeader}>
            <div className={`${styles.label} ${styles.labelRed}`}>stderr</div>
            <button
              className={styles.explainBtn}
              onClick={onExplainError}
              disabled={isExplaining}
            >
              {isExplaining
                ? <><span className={styles.spinner} /> Explaining…</>
                : '🔍 Explain this error'}
            </button>
          </div>
          <pre className={`${styles.outputBox} ${styles.error}`}>{result.stderr}</pre>
        </div>
      )}

      {explanation && (
        <div className={styles.explanationBox}>
          <div className={styles.expTitle}>
            <span style={{ color: 'var(--red)' }}>⚠ {explanation.error_type}</span>
          </div>
          {explanation.what_happened && (
            <div className={styles.expSection}>
              <div className={styles.expLabel}>What happened</div>
              <p className={styles.expText}>{explanation.what_happened}</p>
            </div>
          )}
          {explanation.root_cause && (
            <div className={styles.expSection}>
              <div className={styles.expLabel}>Root cause</div>
              <p className={styles.expText}>{explanation.root_cause}</p>
            </div>
          )}
          {explanation.fix_explanation && (
            <div className={styles.expSection}>
              <div className={styles.expLabel}>Fix</div>
              <p className={styles.expText}>{explanation.fix_explanation}</p>
            </div>
          )}
          {explanation.prevention_tip && (
            <div className={styles.expSection}>
              <div className={styles.expLabel} style={{ color: 'var(--purple)' }}>💡 Prevention tip</div>
              <p className={styles.expText}>{explanation.prevention_tip}</p>
            </div>
          )}
          {explanation.fixed_code && (
            <button className={styles.applyFixBtn} onClick={() => onApplyFix(explanation.fixed_code)}>
              ↑ Apply fixed code to editor
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, color }) {
  return (
    <div className={styles.stat}>
      <div className={styles.statVal} style={color ? { color } : undefined}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  )
}
