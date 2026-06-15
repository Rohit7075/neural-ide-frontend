import { useState } from 'react'
import styles from './TestGeneratorPanel.module.css'

export default function TestGeneratorPanel({
  testResult, error, isGenerating,
  onGenerate, onApply, onClear, lang,
}) {
  const [copied, setCopied]         = useState(false)
  const [activeTest, setActiveTest] = useState(0)

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={styles.panel}>
      {/* Header action */}
      <div className={styles.header}>
        <div>
          <div className={styles.headerTitle}>🧪 AI Test Generator</div>
          <div className={styles.headerSub}>Generates unit tests for your {lang} code</div>
        </div>
        <button
          className={styles.generateBtn}
          onClick={onGenerate}
          disabled={isGenerating}
        >
          {isGenerating
            ? <><span className={styles.spinner} /> Generating…</>
            : '⚡ Generate tests'}
        </button>
      </div>

      {/* Empty */}
      {!testResult && !error && !isGenerating && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🧪</div>
          <p>Click "Generate tests" to create unit tests for your current code</p>
          <div className={styles.emptyFeatures}>
            <span>✓ Edge cases</span>
            <span>✓ Happy path</span>
            <span>✓ Error cases</span>
          </div>
        </div>
      )}

      {/* Loading */}
      {isGenerating && (
        <div className={styles.loading}>
          <div className={styles.dots}><span /><span /><span /></div>
          <p>Analyzing your code and generating tests…</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className={styles.section}>
          <p className={styles.errorText}>⚠ {error}</p>
        </div>
      )}

      {/* Results */}
      {testResult && (
        <>
          {/* Summary stats */}
          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <div className={styles.statVal}>{testResult.tests?.length || 0}</div>
              <div className={styles.statLabel}>Tests</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statVal} style={{ color: 'var(--green)' }}>
                {testResult.tests?.filter(t => t.type === 'happy_path').length || 0}
              </div>
              <div className={styles.statLabel}>Happy path</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statVal} style={{ color: 'var(--amber)' }}>
                {testResult.tests?.filter(t => t.type === 'edge_case').length || 0}
              </div>
              <div className={styles.statLabel}>Edge cases</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statVal} style={{ color: 'var(--red)' }}>
                {testResult.tests?.filter(t => t.type === 'error_case').length || 0}
              </div>
              <div className={styles.statLabel}>Error cases</div>
            </div>
          </div>

          {/* Framework info */}
          {testResult.framework && (
            <div className={styles.frameworkRow}>
              <span className={styles.frameworkLabel}>Framework:</span>
              <span className={styles.frameworkVal}>{testResult.framework}</span>
              {testResult.run_command && (
                <>
                  <span className={styles.frameworkLabel}>Run with:</span>
                  <code className={styles.runCmd}>{testResult.run_command}</code>
                </>
              )}
            </div>
          )}

          {/* Test list */}
          {testResult.tests?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle} style={{ color: 'var(--accent)' }}>🔍 Individual tests</div>
              <div className={styles.testList}>
                {testResult.tests.map((test, i) => (
                  <div
                    key={i}
                    className={`${styles.testItem} ${activeTest === i ? styles.testItemActive : ''}`}
                    onClick={() => setActiveTest(i)}
                  >
                    <span className={styles.testTypeBadge} style={{
                      background: test.type === 'happy_path' ? 'rgba(74,222,128,0.12)' :
                                  test.type === 'edge_case'  ? 'rgba(251,191,36,0.12)'  :
                                  'rgba(248,113,113,0.12)',
                      color: test.type === 'happy_path' ? 'var(--green)' :
                             test.type === 'edge_case'  ? 'var(--amber)' :
                             'var(--red)',
                    }}>
                      {test.type?.replace(/_/g, ' ')}
                    </span>
                    <span className={styles.testName}>{test.name}</span>
                  </div>
                ))}
              </div>

              {/* Selected test description */}
              {testResult.tests[activeTest] && (
                <div className={styles.testDetail}>
                  <p className={styles.testDesc}>{testResult.tests[activeTest].description}</p>
                </div>
              )}
            </div>
          )}

          {/* Full test file */}
          {testResult.test_file && (
            <div className={styles.section}>
              <div className={styles.sectionTitle} style={{ color: 'var(--green)' }}>📄 Complete test file</div>
              <pre className={styles.codeBlock}>{testResult.test_file}</pre>
              <div className={styles.btnRow}>
                <button className={styles.applyBtn} onClick={() => onApply(testResult.test_file)}>
                  ↑ Open in editor
                </button>
                <button
                  className={styles.copyBtn}
                  onClick={() => copyToClipboard(testResult.test_file)}
                >
                  {copied ? '✓ Copied!' : '⎘ Copy'}
                </button>
                <button className={styles.clearBtn} onClick={onClear}>Clear</button>
              </div>
            </div>
          )}

          {/* Setup instructions */}
          {testResult.setup_instructions && (
            <div className={styles.section} style={{ borderColor: 'rgba(167,139,250,0.3)' }}>
              <div className={styles.sectionTitle} style={{ color: 'var(--purple)' }}>📦 Setup</div>
              <p className={styles.setupText}>{testResult.setup_instructions}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
