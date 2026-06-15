import styles from './VizPanel.module.css'

const TYPE_CONFIG = {
  start:    { bg: '#14532d', color: '#4ade80',  label: 'S' },
  process:  { bg: '#1e3a5f', color: '#5b8def',  label: 'P' },
  decision: { bg: '#451a03', color: '#fbbf24',  label: '?' },
  end:      { bg: '#3b0764', color: '#a78bfa',  label: 'E' },
}

const COMPLEXITY_COLOR = { low: 'var(--green)', medium: 'var(--amber)', high: 'var(--red)' }

export default function VizPanel({ vizResult, error, isVisualizing }) {
  if (isVisualizing) {
    return (
      <div className={styles.panel}>
        <div className={styles.loading}>
          <div className={styles.loadingDots}>
            <span /><span /><span />
          </div>
          <p>Generating visualization…</p>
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
        </div>
      </div>
    )
  }

  if (!vizResult) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>⬡</div>
        <p>Click "Visualize" to generate a flow diagram</p>
      </div>
    )
  }

  const { flow_steps = [], structure = {} } = vizResult

  return (
    <div className={styles.panel}>
      {/* Flow diagram */}
      <div className={styles.section}>
        <div className={styles.sectionTitle} style={{ color: 'var(--teal)' }}>⬡ Code flow</div>
        {flow_steps.map((step, i) => {
          const cfg = TYPE_CONFIG[step.type] || TYPE_CONFIG.process
          return (
            <div key={i}>
              <div className={styles.flowNode}>
                <div className={styles.flowNodeBox} style={{ background: cfg.bg, color: cfg.color }}>
                  {cfg.label}
                </div>
                <div>
                  <div className={styles.flowNodeLabel}>{step.label}</div>
                  {step.detail && <div className={styles.flowNodeDetail}>{step.detail}</div>}
                </div>
              </div>
              {i < flow_steps.length - 1 && <div className={styles.flowArrow}>↓</div>}
            </div>
          )
        })}
      </div>

      {/* Structure */}
      <div className={styles.section}>
        <div className={styles.sectionTitle} style={{ color: 'var(--purple)' }}>◈ Structure</div>

        {structure.summary && (
          <p className={styles.summary}>{structure.summary}</p>
        )}

        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <div className={styles.statVal}>{structure.lines ?? '—'}</div>
            <div className={styles.statLbl}>Lines</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statVal} style={{ color: COMPLEXITY_COLOR[structure.complexity] }}>
              {(structure.complexity || '—').toUpperCase()}
            </div>
            <div className={styles.statLbl}>Complexity</div>
          </div>
        </div>

        {structure.functions?.length > 0 && (
          <div className={styles.tagGroup}>
            <div className={styles.tagGroupLabel}>Functions</div>
            <div className={styles.tags}>
              {structure.functions.map(f => (
                <span key={f} className={styles.tag} style={{ background: 'rgba(91,141,239,0.12)', color: 'var(--accent)' }}>{f}</span>
              ))}
            </div>
          </div>
        )}

        {structure.classes?.length > 0 && (
          <div className={styles.tagGroup}>
            <div className={styles.tagGroupLabel}>Classes</div>
            <div className={styles.tags}>
              {structure.classes.map(c => (
                <span key={c} className={styles.tag} style={{ background: 'rgba(45,212,191,0.12)', color: 'var(--teal)' }}>{c}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
