import { useState } from 'react'
import { aiApi } from '../api/client.js'

export function useVisualizer() {
  const [isVisualizing, setIsVisualizing] = useState(false)
  const [vizResult, setVizResult]         = useState(null)
  const [error, setError]                 = useState(null)

  async function visualizeCode(code, lang) {
    setIsVisualizing(true)
    setVizResult(null)
    setError(null)
    try {
      const result = await aiApi.visualize(code, lang)
      setVizResult(result)
    } catch (err) {
      setError(err.message)
    }
    setIsVisualizing(false)
  }

  return { visualizeCode, isVisualizing, vizResult, error }
}
