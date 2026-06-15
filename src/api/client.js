// // All API calls go through here — no keys in the browser!
// const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

// function getToken() {
//   return localStorage.getItem('neural_token')
// }

// async function request(path, options = {}) {
//   const token = getToken()
//   const res = await fetch(`${BASE}${path}`, {
//     ...options,
//     headers: {
//       'Content-Type': 'application/json',
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...options.headers,
//     },
//   })

//   const data = await res.json()
//   if (!res.ok) throw new Error(data.error || `Request failed: ${res.status}`)
//   return data
// }

// // ── Auth ──────────────────────────────────────────────────────
// export const authApi = {
//   register: (name, email, password) =>
//     request('/api/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
//   login: (email, password) =>
//     request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
//   me: () => request('/api/auth/me'),
// }

// // ── Projects ──────────────────────────────────────────────────
// export const projectsApi = {
//   list:   ()                           => request('/api/projects'),
//   get:    (id)                         => request(`/api/projects/${id}`),
//   create: (name, language, content)    => request('/api/projects', { method: 'POST', body: JSON.stringify({ name, language, content }) }),
//   save:   (id, language, content)      => request(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify({ language, content }) }),
//   rename: (id, name)                   => request(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify({ name }) }),
//   delete: (id)                         => request(`/api/projects/${id}`, { method: 'DELETE' }),
// }

// // ── AI ────────────────────────────────────────────────────────
// export const aiApi = {
//   optimize:     (code, lang)              => request('/api/ai/optimize',      { method: 'POST', body: JSON.stringify({ code, lang }) }),
//   visualize:    (code, lang)              => request('/api/ai/visualize',     { method: 'POST', body: JSON.stringify({ code, lang }) }),
//   complexity:   (code, lang)              => request('/api/ai/complexity',    { method: 'POST', body: JSON.stringify({ code, lang }) }),
//   explainError: (error, code, lang)       => request('/api/ai/explain-error', { method: 'POST', body: JSON.stringify({ error, code, lang }) }),
//   chat:         (message, code, lang)     => request('/api/ai/chat',          { method: 'POST', body: JSON.stringify({ message, code, lang }) }),
// }

// // ── Execute ───────────────────────────────────────────────────
// export const executeApi = {
//   run:     (code, lang, stdin, project_id) => request('/api/execute', { method: 'POST', body: JSON.stringify({ code, lang, stdin, project_id }) }),
//   history: ()                              => request('/api/execute/history'),
// }


const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

function getToken() {
  return localStorage.getItem('neural_token')
}

async function request(path, options = {}) {
  const token = getToken()
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || `Request failed: ${res.status}`)
  return data
}

// ── Auth ──────────────────────────────────────────────────────
export const authApi = {
  register: (name, email, password) =>
    request('/api/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  login: (email, password) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  me: () => request('/api/auth/me'),
}

// ── Projects ──────────────────────────────────────────────────
export const projectsApi = {
  list:   ()                        => request('/api/projects'),
  get:    (id)                      => request(`/api/projects/${id}`),
  create: (name, language, content) => request('/api/projects', { method: 'POST', body: JSON.stringify({ name, language, content }) }),
  save:   (id, language, content)   => request(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify({ language, content }) }),
  rename: (id, name)                => request(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify({ name }) }),
  delete: (id)                      => request(`/api/projects/${id}`, { method: 'DELETE' }),
}

// ── AI ────────────────────────────────────────────────────────
export const aiApi = {
  // Phase 2
  optimize:     (code, lang)          => request('/api/ai/optimize',      { method: 'POST', body: JSON.stringify({ code, lang }) }),
  visualize:    (code, lang)          => request('/api/ai/visualize',     { method: 'POST', body: JSON.stringify({ code, lang }) }),
  complexity:   (code, lang)          => request('/api/ai/complexity',    { method: 'POST', body: JSON.stringify({ code, lang }) }),
  explainError: (error, code, lang)   => request('/api/ai/explain-error', { method: 'POST', body: JSON.stringify({ error, code, lang }) }),
  chat:         (message, code, lang) => request('/api/ai/chat',          { method: 'POST', body: JSON.stringify({ message, code, lang }) }),

  // Phase 3 — NEW
  translate:     (code, fromLang, toLang) => request('/api/ai/translate',      { method: 'POST', body: JSON.stringify({ code, fromLang, toLang }) }),
  generateTests: (code, lang)             => request('/api/ai/generate-tests', { method: 'POST', body: JSON.stringify({ code, lang }) }),
  autocomplete:  (prefix, suffix, lang)   => request('/api/ai/autocomplete',   { method: 'POST', body: JSON.stringify({ prefix, suffix, lang }) }),
}

// ── Execute ───────────────────────────────────────────────────
export const executeApi = {
  run:     (code, lang, stdin, project_id) => request('/api/execute', { method: 'POST', body: JSON.stringify({ code, lang, stdin, project_id }) }),
  history: ()                              => request('/api/execute/history'),
}
