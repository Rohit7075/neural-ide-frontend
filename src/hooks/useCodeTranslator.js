import { useState } from 'react'
import { aiApi } from '../api/client.js'

export function useCodeTranslator() {
  const [isTranslating, setIsTranslating]   = useState(false)
  const [translated, setTranslated]         = useState(null)
  const [error, setError]                   = useState(null)

  async function translateCode(code, fromLang, toLang) {
    if (!code?.trim()) { setError('No code to translate'); return }
    if (fromLang === toLang) { setError('Source and target language are the same'); return }
    setIsTranslating(true)
    setTranslated(null)
    setError(null)
    try {
      const result = await aiApi.translate(code, fromLang, toLang)
      setTranslated(result)
    } catch (err) {
      setError(err.message)
    }
    setIsTranslating(false)
  }

  function clearTranslation() {
    setTranslated(null)
    setError(null)
  }

  return { translateCode, isTranslating, translated, error, clearTranslation }
}
