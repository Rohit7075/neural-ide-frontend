import { useState } from 'react'
import { aiApi } from '../api/client.js'

export function useErrorExplainer() {
  const [isExplaining, setIsExplaining] = useState(false)
  const [explanation, setExplanation]   = useState(null)
  const [error, setError]               = useState(null)

  async function explainError(errorText, code, lang) {
    setIsExplaining(true)
    setExplanation(null)
    setError(null)
    try {
      const result = await aiApi.explainError(errorText, code, lang)
      setExplanation(result)
    } catch (err) {
      setError(err.message)
    }
    setIsExplaining(false)
  }

  function clearExplanation() {
    setExplanation(null)
    setError(null)
  }

  return { explainError, isExplaining, explanation, error, clearExplanation }
}
