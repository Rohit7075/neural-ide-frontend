import { useState, useEffect } from 'react'
import styles from './ProjectsSidebar.module.css'

const LANG_EMOJI = {
  python: '🐍', javascript: '🟨', java: '☕',
  cpp: '⚙', go: '🐹', rust: '🦀', typescript: '🔷',
}

export default function ProjectsSidebar({
  projects, isLoading, isSaving, activeProject,
  onLoad, onNew, onSave, onDelete, onClose,
  currentCode, currentLang,
}) {
  const [newName, setNewName]   = useState('')
  const [creating, setCreating] = useState(false)
  const [confirm, setConfirm]   = useState(null)

  function handleCreate(e) {
    e.preventDefault()
    if (!newName.trim()) return
    onNew(newName.trim(), currentLang, currentCode)
    setNewName('')
    setCreating(false)
  }

  function handleDelete(e, id) {
    e.stopPropagation()
    if (confirm === id) {
      onDelete(id)
      setConfirm(null)
    } else {
      setConfirm(id)
      setTimeout(() => setConfirm(null), 3000)
    }
  }

  function formatDate(str) {
    if (!str) return ''
    return new Date(str).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  }

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.headerTitle}>📁 My Projects</span>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>
      </div>

      {/* Save current */}
      {activeProject && (
        <button
          className={styles.saveBtn}
          onClick={() => onSave(activeProject.id, currentLang, currentCode)}
          disabled={isSaving}
        >
          {isSaving ? '⏳ Saving…' : '💾 Save current project'}
        </button>
      )}

      {/* New project */}
      {creating ? (
        <form className={styles.newForm} onSubmit={handleCreate}>
          <input
            className={styles.newInput}
            autoFocus
            placeholder="Project name…"
            value={newName}
            onChange={e => setNewName(e.target.value)}
          />
          <div className={styles.newBtns}>
            <button type="submit" className={styles.newConfirm}>Create</button>
            <button type="button" className={styles.newCancel} onClick={() => setCreating(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <button className={styles.newBtn} onClick={() => setCreating(true)}>
          + New project
        </button>
      )}

      {/* Project list */}
      <div className={styles.list}>
        {isLoading && <div className={styles.hint}>Loading…</div>}
        {!isLoading && projects.length === 0 && (
          <div className={styles.hint}>No projects yet. Create one above!</div>
        )}
        {projects.map(p => (
          <div
            key={p.id}
            className={`${styles.projectItem} ${activeProject?.id === p.id ? styles.active : ''}`}
            onClick={() => onLoad(p)}
          >
            <div className={styles.projectIcon}>{LANG_EMOJI[p.language] || '📄'}</div>
            <div className={styles.projectInfo}>
              <div className={styles.projectName}>{p.name}</div>
              <div className={styles.projectMeta}>{p.language} · {formatDate(p.updated_at)}</div>
            </div>
            <button
              className={`${styles.deleteBtn} ${confirm === p.id ? styles.deleteBtnConfirm : ''}`}
              onClick={e => handleDelete(e, p.id)}
              title={confirm === p.id ? 'Click again to confirm delete' : 'Delete'}
            >
              {confirm === p.id ? '?' : '🗑'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
