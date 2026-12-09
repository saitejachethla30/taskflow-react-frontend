import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export const loginUser = async (credentials) => {
  const response = await api.post('/login/', credentials)

  localStorage.setItem('access_token', response.data.access)
  localStorage.setItem('refresh_token', response.data.refresh)

  return response.data
}

export const registerUser = async (userData) => {
  const response = await api.post('/register/', userData)
  return response.data
}

export const getTasks = async () => {
  const response = await api.get('/tasks/')
  return response.data
}

export const createTask = async (taskData) => {
  const response = await api.post('/tasks/', taskData)
  return response.data
}

export const updateTask = async (id, taskData) => {
  const response = await api.put(`/tasks/${id}/`, taskData)
  return response.data
}

export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}/`)
  return response.data
}

export default api