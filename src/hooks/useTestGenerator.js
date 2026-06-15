import { useState } from 'react'
import { aiApi } from '../api/client.js'

export function useTestGenerator() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [testResult, setTestResult]     = useState(null)
  const [error, setError]               = useState(null)

  async function generateTests(code, lang) {
    if (!code?.trim()) { setError('No code to generate tests for'); return }
    setIsGenerating(true)
    setTestResult(null)
    setError(null)
    try {
      const result = await aiApi.generateTests(code, lang)
      setTestResult(result)
    } catch (err) {
      setError(err.message)
    }
    setIsGenerating(false)
  }

  function clearTests() {
    setTestResult(null)
    setError(null)
  }

  return { generateTests, isGenerating, testResult, error, clearTests }
}
