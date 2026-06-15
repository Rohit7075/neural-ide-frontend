import { useState } from 'react'
import styles from './CodeTranslatorPanel.module.css'

const LANGUAGES = [
  { value: 'python',     label: 'Python'     },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'java',       label: 'Java'       },
  { value: 'cpp',        label: 'C++'        },
  { value: 'go',         label: 'Go'         },
  { value: 'rust',       label: 'Rust'       },
  { value: 'typescript', label: 'TypeScript' },
]

export default function CodeTranslatorPanel({
  currentLang, translated, error, isTranslating,
  onTranslate, onApply, onClear,
}) {
  const [targetLang, setTargetLang] = useState(
    currentLang === 'python' ? 'javascript' : 'python'
  )

  return (
    <div className={styles.panel}>
      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.controlRow}>
          <div className={styles.langBox}>
            <div className={styles.langLabel}>From</div>
            <div className={styles.langValue}>{LANGUAGES.find(l => l.value === currentLang)?.label}</div>
          </div>
          <div className={styles.arrow}>→</div>
          <div className={styles.langBox} style={{ flex: 1 }}>
            <div className={styles.langLabel}>To</div>
            <select
              className={styles.langSelect}
              value={targetLang}
              onChange={e => setTargetLang(e.target.value)}
            >
              {LANGUAGES.filter(l => l.value !== currentLang).map(l => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </div>
          <button
            className={styles.translateBtn}
            onClick={() => onTranslate(targetLang)}
            disabled={isTranslating}
          >
            {isTranslating
              ? <><span className={styles.spinner} /> Translating…</>
              : '⇄ Translate'}
          </button>
        </div>
      </div>

      {/* Empty state */}
      {!translated && !error && !isTranslating && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>⇄</div>
          <p>Select a target language and click Translate</p>
          <p className={styles.emptyHint}>Your current editor code will be converted</p>
        </div>
      )}

      {/* Loading */}
      {isTranslating && (
        <div className={styles.loading}>
          <div className={styles.dots}><span /><span /><span /></div>
          <p>Translating {LANGUAGES.find(l => l.value === currentLang)?.label} → {LANGUAGES.find(l => l.value === targetLang)?.label}…</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className={styles.section}>
          <p className={styles.errorText}>⚠ {error}</p>
        </div>
      )}

      {/* Result */}
      {translated && (
        <>
          {/* Notes */}
          {translated.notes && (
            <div className={styles.section}>
              <div className={styles.sectionTitle} style={{ color: 'var(--accent)' }}>💡 Translation notes</div>
              <p className={styles.notesText}>{translated.notes}</p>
            </div>
          )}

          {/* Differences */}
          {translated.differences?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle} style={{ color: 'var(--amber)' }}>⚠ Key differences</div>
              {translated.differences.map((d, i) => (
                <div key={i} className={styles.diffItem}>
                  <span className={styles.diffBullet}>•</span>
                  <span className={styles.diffText}>{d}</span>
                </div>
              ))}
            </div>
          )}

          {/* Translated code */}
          <div className={styles.section}>
            <div className={styles.sectionTitle} style={{ color: 'var(--green)' }}>
              ✓ {LANGUAGES.find(l => l.value === translated.target_lang)?.label} code
            </div>
            <pre className={styles.codeBlock}>{translated.translated_code}</pre>
            <div className={styles.btnRow}>
              <button className={styles.applyBtn} onClick={() => onApply(translated.translated_code, translated.target_lang)}>
                ↑ Open in editor
              </button>
              <button className={styles.clearBtn} onClick={onClear}>Clear</button>
            </div>
          </div>

          {/* Packages */}
          {translated.packages_needed?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle} style={{ color: 'var(--purple)' }}>📦 Packages needed</div>
              <div className={styles.packages}>
                {translated.packages_needed.map((p, i) => (
                  <span key={i} className={styles.packageTag}>{p}</span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
