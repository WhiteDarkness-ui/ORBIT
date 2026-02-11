import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000
})

export const debrisAPI = {
  getAll: () => api.get('/debris'),
  getStats: () => api.get('/debris/stats'),
  getByRiskLevel: (level) => api.get(`/debris/risk/${level}`),
  analyze: () => api.get('/debris/analyze'),
  getInsights: () => api.get('/debris/insights')
}

export default api
