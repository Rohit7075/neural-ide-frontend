import { useState, useEffect } from 'react'
import { authApi } from '../api/client.js'

export function useAuth() {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  // On mount, check if token exists and is valid
  useEffect(() => {
    const token = localStorage.getItem('neural_token')
    if (!token) { setLoading(false); return }

    authApi.me()
      .then(data => setUser(data.user))
      .catch(() => localStorage.removeItem('neural_token'))
      .finally(() => setLoading(false))
  }, [])

  async function login(email, password) {
    setError(null)
    const data = await authApi.login(email, password)
    localStorage.setItem('neural_token', data.token)
    setUser(data.user)
    return data.user
  }

  async function register(name, email, password) {
    setError(null)
    const data = await authApi.register(name, email, password)
    localStorage.setItem('neural_token', data.token)
    setUser(data.user)
    return data.user
  }

  function logout() {
    localStorage.removeItem('neural_token')
    setUser(null)
  }

  return { user, loading, error, setError, login, register, logout }
}
