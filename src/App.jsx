// import { useRef, useState, useEffect } from 'react'

// import TopBar          from './components/TopBar'
// import CodeEditor      from './components/CodeEditor'
// import OutputPanel     from './components/OutputPanel'
// import AIPanel         from './components/AIPanel'
// import VizPanel        from './components/VizPanel'
// import ChatPanel       from './components/ChatPanel'
// import ComplexityPanel from './components/ComplexityPanel'
// import StatusBar       from './components/StatusBar'
// import AuthScreen      from './components/AuthScreen'
// import ProjectsSidebar from './components/ProjectsSidebar'

// import { useAuth }              from './hooks/useAuth'
// import { useProjects }          from './hooks/useProjects'
// import { useCodeRunner }        from './hooks/useCodeRunner'
// import { useAIOptimizer }       from './hooks/useAIOptimizer'
// import { useVisualizer }        from './hooks/useVisualizer'
// import { useAIChat }            from './hooks/useAIChat'
// import { useComplexityAnalyzer} from './hooks/useComplexityAnalyzer'
// import { useErrorExplainer }    from './hooks/useErrorExplainer'

// import { SAMPLES } from './constants'
// import styles from './App.module.css'

// const TABS = [
//   { id: 'output',     label: '▶ Output'     },
//   { id: 'ai',         label: '✦ AI Review'  },
//   { id: 'viz',        label: '⬡ Visualize'  },
//   { id: 'complexity', label: '⚡ Complexity' },
//   { id: 'chat',       label: '💬 Chat'       },
// ]

// export default function App() {
//   const [lang, setLang]           = useState('python')
//   const [code, setCode]           = useState(SAMPLES['python'])
//   const [stdin, setStdin]         = useState('')
//   const [activeTab, setTab]       = useState('output')
//   const [status, setStatus]       = useState('Ready')
//   const [showSidebar, setShowSidebar] = useState(false)
//   const editorRef = useRef(null)

//   // Auth
//   const { user, loading: authLoading, error: authError, setError: setAuthError, login, register, logout } = useAuth()

//   // Projects
//   const {
//     projects, isLoading: projectsLoading, isSaving,
//     activeProject, setActiveProject,
//     loadProjects, createProject, saveProject, deleteProject,
//   } = useProjects()

//   // Load projects when user logs in
//   useEffect(() => {
//     if (user) loadProjects()
//   }, [user])

//   // Hooks
//   const { runCode, isRunning, result }                               = useCodeRunner()
//   const { optimizeCode, isOptimizing, aiResult, error: aiError }    = useAIOptimizer()
//   const { visualizeCode, isVisualizing, vizResult, error: vizError } = useVisualizer()
//   const { messages, sendMessage, isThinking, clearChat }            = useAIChat()
//   const { analyzeComplexity, isAnalyzing, complexityResult, error: complexityError } = useComplexityAnalyzer()
//   const { explainError, isExplaining, explanation, clearExplanation } = useErrorExplainer()

//   // ── Handlers ─────────────────────────────────────────────────

//   function handleLangChange(newLang) {
//     setLang(newLang)
//     const sample = SAMPLES[newLang] || ''
//     setCode(sample)
//     if (editorRef.current) editorRef.current.setValue(sample)
//     setStatus('Language: ' + newLang)
//   }

//   function handleRun() {
//     setTab('output')
//     setStatus('Running code…')
//     clearExplanation()
//     runCode(code, lang, stdin, activeProject?.id).then(() => setStatus('Execution complete'))
//   }

//   function handleOptimize() {
//     setTab('ai')
//     setStatus('AI analyzing…')
//     optimizeCode(code, lang).then(() => setStatus('AI analysis complete'))
//   }

//   function handleVisualize() {
//     setTab('viz')
//     setStatus('Generating visualization…')
//     visualizeCode(code, lang).then(() => setStatus('Visualization complete'))
//   }

//   function handleComplexity() {
//     setTab('complexity')
//     setStatus('Analyzing complexity…')
//     analyzeComplexity(code, lang).then(() => setStatus('Complexity analysis complete'))
//   }

//   function handleClear() {
//     setCode('')
//     setStdin('')
//     clearExplanation()
//     if (editorRef.current) editorRef.current.setValue('')
//     setStatus('Cleared')
//   }

//   function handleApply(newCode) {
//     setCode(newCode)
//     if (editorRef.current) editorRef.current.setValue(newCode)
//     setTab('output')
//     setStatus('Code applied to editor ✓')
//   }

//   function handleExplainError() {
//     if (result?.stderr) {
//       setStatus('Explaining error…')
//       explainError(result.stderr, code, lang).then(() => setStatus('Error explained'))
//     }
//   }

//   // ── Project handlers ─────────────────────────────────────────

//   function handleLoadProject(project) {
//     setActiveProject(project)
//     setLang(project.language)
//     const content = project.content || ''
//     setCode(content)
//     if (editorRef.current) editorRef.current.setValue(content)
//     setStatus(`Loaded: ${project.name}`)
//     setShowSidebar(false)
//   }

//   async function handleNewProject(name, language, content) {
//     try {
//       await createProject(name, language, content)
//       setStatus(`Project "${name}" created ✓`)
//     } catch (err) {
//       setStatus('Error: ' + err.message)
//     }
//   }

//   async function handleSaveProject(id, language, content) {
//     await saveProject(id, language, content)
//     setStatus('Project saved ✓')
//   }

//   function handleToggleSidebar() {
//     if (!showSidebar) loadProjects()
//     setShowSidebar(s => !s)
//   }

//   // ── Auth loading ──────────────────────────────────────────────
//   if (authLoading) {
//     return (
//       <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'var(--bg)', color:'var(--text3)', fontSize:13 }}>
//         Loading…
//       </div>
//     )
//   }

//   // ── Auth screen ───────────────────────────────────────────────
//   if (!user) {
//     return (
//       <AuthScreen
//         onLogin={login}
//         onRegister={register}
//         error={authError}
//         setError={setAuthError}
//       />
//     )
//   }

//   // ── Main IDE ──────────────────────────────────────────────────
//   return (
//     <div className={styles.app}>
//       <TopBar
//         lang={lang}
//         user={user}
//         activeProject={activeProject}
//         isSaving={isSaving}
//         onLangChange={handleLangChange}
//         onRun={handleRun}
//         onOptimize={handleOptimize}
//         onVisualize={handleVisualize}
//         onComplexity={handleComplexity}
//         onClear={handleClear}
//         onToggleSidebar={handleToggleSidebar}
//         onSave={() => activeProject && handleSaveProject(activeProject.id, lang, code)}
//         onLogout={logout}
//         isRunning={isRunning}
//         isOptimizing={isOptimizing}
//         isVisualizing={isVisualizing}
//         isAnalyzing={isAnalyzing}
//       />

//       <div className={styles.main}>
//         {/* Projects sidebar */}
//         {showSidebar && (
//           <ProjectsSidebar
//             projects={projects}
//             isLoading={projectsLoading}
//             isSaving={isSaving}
//             activeProject={activeProject}
//             currentCode={code}
//             currentLang={lang}
//             onLoad={handleLoadProject}
//             onNew={handleNewProject}
//             onSave={handleSaveProject}
//             onDelete={deleteProject}
//             onClose={() => setShowSidebar(false)}
//           />
//         )}

//         <CodeEditor
//           value={code}
//           lang={lang}
//           onChange={setCode}
//           editorRef={editorRef}
//           projectName={activeProject?.name}
//         />

//         <div className={styles.rightPane}>
//           <div className={styles.tabs}>
//             {TABS.map(tab => (
//               <button
//                 key={tab.id}
//                 className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
//                 onClick={() => setTab(tab.id)}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>

//           <div className={styles.panelHost}>
//             {activeTab === 'output' && (
//               <OutputPanel
//                 result={result}
//                 stdin={stdin}
//                 onStdinChange={setStdin}
//                 onExplainError={handleExplainError}
//                 isExplaining={isExplaining}
//                 explanation={explanation}
//                 onApplyFix={handleApply}
//               />
//             )}
//             {activeTab === 'ai' && (
//               <AIPanel aiResult={aiResult} error={aiError} isOptimizing={isOptimizing} onApply={handleApply} />
//             )}
//             {activeTab === 'viz' && (
//               <VizPanel vizResult={vizResult} error={vizError} isVisualizing={isVisualizing} />
//             )}
//             {activeTab === 'complexity' && (
//               <ComplexityPanel complexityResult={complexityResult} error={complexityError} isAnalyzing={isAnalyzing} />
//             )}
//             {activeTab === 'chat' && (
//               <ChatPanel
//                 messages={messages}
//                 isThinking={isThinking}
//                 onSend={(msg) => sendMessage(msg, code, lang)}
//                 onClear={clearChat}
//               />
//             )}
//           </div>
//         </div>
//       </div>

//       <StatusBar lang={lang} status={status} user={user} activeProject={activeProject} />
//     </div>
//   )
// }

import { useRef, useState, useEffect } from 'react'

import TopBar              from './components/TopBar'
import CodeEditor          from './components/CodeEditor'
import OutputPanel         from './components/OutputPanel'
import AIPanel             from './components/AIPanel'
import VizPanel            from './components/VizPanel'
import ChatPanel           from './components/ChatPanel'
import ComplexityPanel     from './components/ComplexityPanel'
import CodeTranslatorPanel from './components/CodeTranslatorPanel'
import TestGeneratorPanel  from './components/TestGeneratorPanel'
import AuthScreen          from './components/AuthScreen'
import ProjectsSidebar     from './components/ProjectsSidebar'

import { useAuth }              from './hooks/useAuth'
import { useProjects }          from './hooks/useProjects'
import { useCodeRunner }        from './hooks/useCodeRunner'
import { useAIOptimizer }       from './hooks/useAIOptimizer'
import { useVisualizer }        from './hooks/useVisualizer'
import { useAIChat }            from './hooks/useAIChat'
import { useComplexityAnalyzer} from './hooks/useComplexityAnalyzer'
import { useErrorExplainer }    from './hooks/useErrorExplainer'
import { useCodeTranslator }    from './hooks/useCodeTranslator'
import { useTestGenerator }     from './hooks/useTestGenerator'
import { useAIAutocomplete }    from './hooks/useAIAutocomplete'

import { SAMPLES } from './constants'
import styles from './App.module.css'

const TABS = [
  { id: 'output',     label: '▶ Output'      },
  { id: 'ai',         label: '✦ Optimize'    },
  { id: 'viz',        label: '⬡ Visualize'   },
  { id: 'complexity', label: '⚡ Complexity'  },
  { id: 'translate',  label: '⇄ Translate'   },
  { id: 'tests',      label: '🧪 Tests'       },
  { id: 'chat',       label: '💬 Chat'        },
]

export default function App() {
  const [lang, setLang]               = useState('python')
  const [code, setCode]               = useState(SAMPLES['python'])
  const [stdin, setStdin]             = useState('')
  const [activeTab, setTab]           = useState('output')
  const [status, setStatus]           = useState('Ready')
  const [showSidebar, setShowSidebar] = useState(false)
  const [autocompleteOn, setAutocompleteOn] = useState(true)
  const editorRef = useRef(null)

  // Auth
  const { user, loading: authLoading, error: authError, setError: setAuthError, login, register, logout } = useAuth()

  // Projects
  const {
    projects, isLoading: projectsLoading, isSaving,
    activeProject, setActiveProject,
    loadProjects, createProject, saveProject, deleteProject,
  } = useProjects()

  useEffect(() => { if (user) loadProjects() }, [user])

  // Phase 2 hooks
  const { runCode, isRunning, result }                                  = useCodeRunner()
  const { optimizeCode, isOptimizing, aiResult, error: aiError }        = useAIOptimizer()
  const { visualizeCode, isVisualizing, vizResult, error: vizError }    = useVisualizer()
  const { messages, sendMessage, isThinking, clearChat }                = useAIChat()
  const { analyzeComplexity, isAnalyzing, complexityResult, error: complexityError } = useComplexityAnalyzer()
  const { explainError, isExplaining, explanation, clearExplanation }   = useErrorExplainer()

  // Phase 3 hooks
  const { translateCode, isTranslating, translated, error: translateError, clearTranslation } = useCodeTranslator()
  const { generateTests, isGenerating, testResult, error: testError, clearTests }             = useTestGenerator()

  // AI Autocomplete — wires into Monaco automatically
  useAIAutocomplete(editorRef, lang, autocompleteOn)

  // ── Handlers ─────────────────────────────────────────────────

  function handleLangChange(newLang) {
    setLang(newLang)
    const sample = SAMPLES[newLang] || ''
    setCode(sample)
    if (editorRef.current) editorRef.current.setValue(sample)
    setStatus('Language: ' + newLang)
  }

  function handleRun() {
    setTab('output'); setStatus('Running code…'); clearExplanation()
    runCode(code, lang, stdin, activeProject?.id).then(() => setStatus('Execution complete'))
  }

  function handleOptimize() {
    setTab('ai'); setStatus('AI analyzing…')
    optimizeCode(code, lang).then(() => setStatus('AI analysis complete'))
  }

  function handleVisualize() {
    setTab('viz'); setStatus('Generating visualization…')
    visualizeCode(code, lang).then(() => setStatus('Visualization complete'))
  }

  function handleComplexity() {
    setTab('complexity'); setStatus('Analyzing complexity…')
    analyzeComplexity(code, lang).then(() => setStatus('Complexity analysis complete'))
  }

  function handleTranslate(targetLang) {
    setStatus(`Translating ${lang} → ${targetLang}…`)
    translateCode(code, lang, targetLang).then(() => setStatus('Translation complete'))
  }

  function handleGenerateTests() {
    setStatus('Generating tests…')
    generateTests(code, lang).then(() => setStatus('Tests generated'))
  }

  function handleClear() {
    setCode(''); setStdin(''); clearExplanation()
    if (editorRef.current) editorRef.current.setValue('')
    setStatus('Cleared')
  }

  function handleApply(newCode, newLang) {
    // If a new lang is provided (from translator), switch the editor language too
    if (newLang && newLang !== lang) {
      setLang(newLang)
    }
    setCode(newCode)
    if (editorRef.current) editorRef.current.setValue(newCode)
    setTab('output')
    setStatus('Code applied to editor ✓')
  }

  function handleExplainError() {
    if (result?.stderr) {
      setStatus('Explaining error…')
      explainError(result.stderr, code, lang).then(() => setStatus('Error explained'))
    }
  }

  // Project handlers
  function handleLoadProject(project) {
    setActiveProject(project)
    setLang(project.language)
    const content = project.content || ''
    setCode(content)
    if (editorRef.current) editorRef.current.setValue(content)
    setStatus(`Loaded: ${project.name}`)
    setShowSidebar(false)
  }

  async function handleNewProject(name, language, content) {
    try {
      await createProject(name, language, content)
      setStatus(`Project "${name}" created ✓`)
    } catch (err) { setStatus('Error: ' + err.message) }
  }

  async function handleSaveProject(id, language, content) {
    await saveProject(id, language, content)
    setStatus('Project saved ✓')
  }

  function handleToggleSidebar() {
    if (!showSidebar) loadProjects()
    setShowSidebar(s => !s)
  }

  // Auth loading
  if (authLoading) {
    return (
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'var(--bg)', color:'var(--text3)', fontSize:13 }}>
        Loading…
      </div>
    )
  }

  // Auth screen
  if (!user) {
    return <AuthScreen onLogin={login} onRegister={register} error={authError} setError={setAuthError} />
  }

  // Main IDE
  return (
    <div className={styles.app}>
      <TopBar
        lang={lang}
        user={user}
        activeProject={activeProject}
        isSaving={isSaving}
        autocompleteOn={autocompleteOn}
        onAutocompleteToggle={() => setAutocompleteOn(v => !v)}
        onLangChange={handleLangChange}
        onRun={handleRun}
        onOptimize={handleOptimize}
        onVisualize={handleVisualize}
        onComplexity={handleComplexity}
        onTranslate={() => setTab('translate')}
        onTests={() => { setTab('tests') }}
        onClear={handleClear}
        onToggleSidebar={handleToggleSidebar}
        onSave={() => activeProject && handleSaveProject(activeProject.id, lang, code)}
        onLogout={logout}
        isRunning={isRunning}
        isOptimizing={isOptimizing}
        isVisualizing={isVisualizing}
        isAnalyzing={isAnalyzing}
        isTranslating={isTranslating}
        isGenerating={isGenerating}
      />

      <div className={styles.main}>
        {showSidebar && (
          <ProjectsSidebar
            projects={projects}
            isLoading={projectsLoading}
            isSaving={isSaving}
            activeProject={activeProject}
            currentCode={code}
            currentLang={lang}
            onLoad={handleLoadProject}
            onNew={handleNewProject}
            onSave={handleSaveProject}
            onDelete={deleteProject}
            onClose={() => setShowSidebar(false)}
          />
        )}

        <CodeEditor
          value={code}
          lang={lang}
          onChange={setCode}
          editorRef={editorRef}
          projectName={activeProject?.name}
        />

        <div className={styles.rightPane}>
          <div className={styles.tabs}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                onClick={() => setTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.panelHost}>
            {activeTab === 'output' && (
              <OutputPanel
                result={result} stdin={stdin} onStdinChange={setStdin}
                onExplainError={handleExplainError}
                isExplaining={isExplaining} explanation={explanation}
                onApplyFix={handleApply}
              />
            )}
            {activeTab === 'ai' && (
              <AIPanel aiResult={aiResult} error={aiError} isOptimizing={isOptimizing} onApply={handleApply} />
            )}
            {activeTab === 'viz' && (
              <VizPanel vizResult={vizResult} error={vizError} isVisualizing={isVisualizing} />
            )}
            {activeTab === 'complexity' && (
              <ComplexityPanel complexityResult={complexityResult} error={complexityError} isAnalyzing={isAnalyzing} />
            )}
            {activeTab === 'translate' && (
              <CodeTranslatorPanel
                currentLang={lang}
                translated={translated}
                error={translateError}
                isTranslating={isTranslating}
                onTranslate={handleTranslate}
                onApply={handleApply}
                onClear={clearTranslation}
              />
            )}
            {activeTab === 'tests' && (
              <TestGeneratorPanel
                lang={lang}
                testResult={testResult}
                error={testError}
                isGenerating={isGenerating}
                onGenerate={handleGenerateTests}
                onApply={handleApply}
                onClear={clearTests}
              />
            )}
            {activeTab === 'chat' && (
              <ChatPanel
                messages={messages} isThinking={isThinking}
                onSend={(msg) => sendMessage(msg, code, lang)}
                onClear={clearChat}
              />
            )}
          </div>
        </div>
      </div>

      <StatusBar lang={lang} status={status} user={user} activeProject={activeProject} autocompleteOn={autocompleteOn} />
    </div>
  )
}

// Inline StatusBar to avoid an extra file change
function StatusBar({ lang, status, user, activeProject, autocompleteOn }) {
  const LANG_LABEL = {
    python:'Python 3', javascript:'JavaScript', java:'Java 15',
    cpp:'C++ 17', go:'Go 1.16', rust:'Rust', typescript:'TypeScript 5'
  }
  return (
    <div style={{
      height:24, background:'var(--accent2)', display:'flex', alignItems:'center',
      padding:'0 12px', gap:16, flexShrink:0,
    }}>
      {[
        { dot: true, text: 'Connected' },
        { text: LANG_LABEL[lang] || lang },
        activeProject && { text: '📁 ' + activeProject.name },
        { text: status },
        { text: autocompleteOn ? '✦ AI complete ON' : '✦ AI complete OFF', style: { marginLeft:'auto', opacity: autocompleteOn ? 1 : 0.5 } },
        user && { text: '👤 ' + user.name },
      ].filter(Boolean).map((item, i) => (
        <div key={i} style={{ fontSize:10, color:'rgba(255,255,255,0.8)', fontWeight:500, display:'flex', alignItems:'center', gap:5, ...item.style }}>
          {item.dot && <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--green)', display:'inline-block' }} />}
          {item.text}
        </div>
      ))}
    </div>
  )
}
