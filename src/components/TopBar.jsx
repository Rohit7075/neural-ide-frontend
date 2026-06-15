// import styles from './TopBar.module.css'

// const LANGUAGES = [
//   { value: 'python',     label: 'Python'     },
//   { value: 'javascript', label: 'JavaScript' },
//   { value: 'java',       label: 'Java'       },
//   { value: 'cpp',        label: 'C++'        },
//   { value: 'go',         label: 'Go'         },
//   { value: 'rust',       label: 'Rust'       },
//   { value: 'typescript', label: 'TypeScript' },
// ]

// export default function TopBar({
//   lang, user, activeProject, isSaving,
//   onLangChange, onRun, onOptimize, onVisualize, onComplexity,
//   onClear, onToggleSidebar, onSave, onLogout,
//   isRunning, isOptimizing, isVisualizing, isAnalyzing,
// }) {
//   return (
//     <div className={styles.topbar}>
//       {/* Left: Logo + projects */}
//       <div className={styles.left}>
//         <div className={styles.logo}>
//           <div className={styles.logoIcon}>
//             <svg viewBox="0 0 16 16" fill="white" width="14" height="14">
//               <path d="M3 2h10v2H3zm0 4h10v2H3zm0 4h6v2H3z"/>
//             </svg>
//           </div>
//           <span className={styles.logoText}>NeuralIDE</span>
//           <span className={styles.logoBadge}>AI</span>
//         </div>

//         <div className={styles.sep} />

//         <button className={styles.projectsBtn} onClick={onToggleSidebar}>
//           📁 {activeProject ? activeProject.name : 'Projects'}
//         </button>

//         {activeProject && (
//           <button className={styles.saveBtn} onClick={onSave} disabled={isSaving}>
//             {isSaving ? '⏳' : '💾'} Save
//           </button>
//         )}
//       </div>

//       {/* Center: Lang + actions */}
//       <div className={styles.center}>
//         <select className={styles.langSelect} value={lang} onChange={e => onLangChange(e.target.value)}>
//           {LANGUAGES.map(l => (
//             <option key={l.value} value={l.value}>{l.label}</option>
//           ))}
//         </select>

//         <div className={styles.actions}>
//           <button className={`${styles.btn} ${styles.btnClear}`} onClick={onClear}>Clear</button>
//           <button className={`${styles.btn} ${styles.btnComplexity}`} onClick={onComplexity} disabled={isAnalyzing}>
//             {isAnalyzing ? <><Spinner color="var(--teal)" /> Analyzing…</> : '⚡ Complexity'}
//           </button>
//           <button className={`${styles.btn} ${styles.btnViz}`} onClick={onVisualize} disabled={isVisualizing}>
//             {isVisualizing ? <><Spinner color="var(--purple)" /> Analyzing…</> : '⬡ Visualize'}
//           </button>
//           <button className={`${styles.btn} ${styles.btnAI}`} onClick={onOptimize} disabled={isOptimizing}>
//             {isOptimizing ? <><Spinner /> Analyzing…</> : '✦ AI Optimize'}
//           </button>
//           <button className={`${styles.btn} ${styles.btnRun}`} onClick={onRun} disabled={isRunning}>
//             {isRunning ? <><Spinner color="#052e16" /> Running…</> : '▶ Run'}
//           </button>
//         </div>
//       </div>

//       {/* Right: User */}
//       <div className={styles.userArea}>
//         <div className={styles.avatar}>{user?.name?.[0]?.toUpperCase()}</div>
//         <span className={styles.userName}>{user?.name}</span>
//         <button className={styles.logoutBtn} onClick={onLogout}>Sign out</button>
//       </div>
//     </div>
//   )
// }

// function Spinner({ color = 'white' }) {
//   return (
//     <span style={{
//       display: 'inline-block', width: 10, height: 10,
//       border: `2px solid rgba(255,255,255,0.3)`,
//       borderTopColor: color, borderRadius: '50%',
//       animation: 'spin 0.6s linear infinite',
//     }} />
//   )
// }
import styles from './TopBar.module.css'

const LANGUAGES = [
  { value: 'python',     label: 'Python'     },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'java',       label: 'Java'       },
  { value: 'cpp',        label: 'C++'        },
  { value: 'go',         label: 'Go'         },
  { value: 'rust',       label: 'Rust'       },
  { value: 'typescript', label: 'TypeScript' },
]

export default function TopBar({
  lang, user, activeProject, isSaving, autocompleteOn,
  onLangChange, onRun, onOptimize, onVisualize, onComplexity,
  onTranslate, onTests, onClear, onToggleSidebar, onSave,
  onLogout, onAutocompleteToggle,
  isRunning, isOptimizing, isVisualizing, isAnalyzing, isTranslating, isGenerating,
}) {
  return (
    <div className={styles.topbar}>
      {/* Left */}
      <div className={styles.left}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg viewBox="0 0 16 16" fill="white" width="14" height="14">
              <path d="M3 2h10v2H3zm0 4h10v2H3zm0 4h6v2H3z"/>
            </svg>
          </div>
          <span className={styles.logoText}>NeuralIDE</span>
          <span className={styles.logoBadge}>AI</span>
        </div>
        <div className={styles.sep} />
        <button className={styles.projectsBtn} onClick={onToggleSidebar}>
          📁 {activeProject ? activeProject.name : 'Projects'}
        </button>
        {activeProject && (
          <button className={styles.saveBtn} onClick={onSave} disabled={isSaving}>
            {isSaving ? '⏳' : '💾'} Save
          </button>
        )}
      </div>

      {/* Center */}
      <div className={styles.center}>
        <select className={styles.langSelect} value={lang} onChange={e => onLangChange(e.target.value)}>
          {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
        </select>

        <div className={styles.actions}>
          <button className={`${styles.btn} ${styles.btnClear}`} onClick={onClear}>Clear</button>

          {/* Phase 3 buttons */}
          <button className={`${styles.btn} ${styles.btnTests}`} onClick={onTests} disabled={isGenerating}>
            {isGenerating ? <><Spinner color="var(--teal)" /> Generating…</> : '🧪 Tests'}
          </button>
          <button className={`${styles.btn} ${styles.btnTranslate}`} onClick={onTranslate} disabled={isTranslating}>
            {isTranslating ? <><Spinner color="var(--amber)" /> Translating…</> : '⇄ Translate'}
          </button>

          {/* Phase 2 buttons */}
          <button className={`${styles.btn} ${styles.btnComplexity}`} onClick={onComplexity} disabled={isAnalyzing}>
            {isAnalyzing ? <><Spinner color="var(--teal)" /> Analyzing…</> : '⚡ Complexity'}
          </button>
          <button className={`${styles.btn} ${styles.btnViz}`} onClick={onVisualize} disabled={isVisualizing}>
            {isVisualizing ? <><Spinner color="var(--purple)" /> Analyzing…</> : '⬡ Visualize'}
          </button>
          <button className={`${styles.btn} ${styles.btnAI}`} onClick={onOptimize} disabled={isOptimizing}>
            {isOptimizing ? <><Spinner /> Analyzing…</> : '✦ Optimize'}
          </button>
          <button className={`${styles.btn} ${styles.btnRun}`} onClick={onRun} disabled={isRunning}>
            {isRunning ? <><Spinner color="#052e16" /> Running…</> : '▶ Run'}
          </button>
        </div>
      </div>

      {/* Right: autocomplete toggle + user */}
      <div className={styles.userArea}>
        <button
          className={`${styles.acBtn} ${autocompleteOn ? styles.acBtnOn : ''}`}
          onClick={onAutocompleteToggle}
          title={autocompleteOn ? 'AI Autocomplete ON — click to disable' : 'AI Autocomplete OFF — click to enable'}
        >
          ✦ AC
        </button>
        <div className={styles.sep} />
        <div className={styles.avatar}>{user?.name?.[0]?.toUpperCase()}</div>
        <span className={styles.userName}>{user?.name}</span>
        <button className={styles.logoutBtn} onClick={onLogout}>Sign out</button>
      </div>
    </div>
  )
}

function Spinner({ color = 'white' }) {
  return (
    <span style={{
      display: 'inline-block', width: 10, height: 10,
      border: `2px solid rgba(255,255,255,0.3)`,
      borderTopColor: color, borderRadius: '50%',
      animation: 'spin 0.6s linear infinite',
    }} />
  )
}
