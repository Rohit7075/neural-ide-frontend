import { useState, useCallback } from 'react'
import { projectsApi } from '../api/client.js'

export function useProjects() {
  const [projects, setProjects]       = useState([])
  const [isLoading, setIsLoading]     = useState(false)
  const [isSaving, setIsSaving]       = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [error, setError]             = useState(null)

  const loadProjects = useCallback(async () => {
    setIsLoading(true)
    try {
      const data = await projectsApi.list()
      setProjects(data.projects)
    } catch (err) {
      setError(err.message)
    }
    setIsLoading(false)
  }, [])

  async function createProject(name, language, content) {
    const data = await projectsApi.create(name, language, content)
    setProjects(prev => [data.project, ...prev])
    setActiveProject(data.project)
    return data.project
  }

  async function saveProject(id, language, content) {
    setIsSaving(true)
    try {
      await projectsApi.save(id, language, content)
      setProjects(prev => prev.map(p =>
        p.id === id ? { ...p, language, content, updated_at: new Date().toISOString() } : p
      ))
      if (activeProject?.id === id) {
        setActiveProject(prev => ({ ...prev, language, content }))
      }
    } catch (err) {
      setError(err.message)
    }
    setIsSaving(false)
  }

  async function deleteProject(id) {
    await projectsApi.delete(id)
    setProjects(prev => prev.filter(p => p.id !== id))
    if (activeProject?.id === id) setActiveProject(null)
  }

  return {
    projects, isLoading, isSaving, activeProject,
    setActiveProject, error,
    loadProjects, createProject, saveProject, deleteProject,
  }
}
