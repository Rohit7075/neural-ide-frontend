import styles from './StatusBar.module.css'
import { LANG_LABEL } from '../constants'

export default function StatusBar({ lang, status, user, activeProject }) {
  return (
    <div className={styles.bar}>
      <div className={styles.item}>
        <span className={styles.dot} />
        Connected
      </div>
      <div className={styles.item}>{LANG_LABEL[lang]}</div>
      {activeProject && (
        <div className={styles.item}>📁 {activeProject.name}</div>
      )}
      <div className={styles.item}>{status}</div>
      {user && (
        <div className={styles.item} style={{ marginLeft: 'auto' }}>
          👤 {user.name}
        </div>
      )}
    </div>
  )
}
