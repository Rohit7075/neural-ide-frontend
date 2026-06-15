import { useState } from 'react'
import { aiApi } from '../api/client.js'

export function useAIOptimizer() {
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [aiResult, setAiResult]         = useState(null)
  const [error, setError]               = useState(null)

  async function optimizeCode(code, lang) {
    setIsOptimizing(true)
    setAiResult(null)
    setError(null)
    try {
      const result = await aiApi.optimize(code, lang)
      setAiResult(result)
    } catch (err) {
      setError(err.message)
    }
    setIsOptimizing(false)
  }

  return { optimizeCode, isOptimizing, aiResult, error }
}
