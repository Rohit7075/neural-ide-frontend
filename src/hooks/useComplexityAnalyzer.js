import { useState } from 'react'
import { aiApi } from '../api/client.js'

export function useComplexityAnalyzer() {
  const [isAnalyzing, setIsAnalyzing]         = useState(false)
  const [complexityResult, setComplexityResult] = useState(null)
  const [error, setError]                     = useState(null)

  async function analyzeComplexity(code, lang) {
    setIsAnalyzing(true)
    setComplexityResult(null)
    setError(null)
    try {
      const result = await aiApi.complexity(code, lang)
      setComplexityResult(result)
    } catch (err) {
      setError(err.message)
    }
    setIsAnalyzing(false)
  }

  return { analyzeComplexity, isAnalyzing, complexityResult, error }
}
