import { useState } from 'react'
import { executeApi } from '../api/client.js'

export function useCodeRunner() {
  const [isRunning, setIsRunning] = useState(false)
  const [result, setResult]       = useState(null)

  async function runCode(code, lang, stdin = '', projectId = null) {
    setIsRunning(true)
    setResult(null)
    try {
      const data = await executeApi.run(code, lang, stdin, projectId)
      setResult(data)
    } catch (err) {
      setResult({
        stdout: '',
        stderr: err.message,
        exitCode: 1,
        time: '—',
        memory: '—',
        status: 'Error',
      })
    }
    setIsRunning(false)
  }

  return { runCode, isRunning, result }
}
