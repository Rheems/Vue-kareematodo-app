import axios from 'axios'

const API_BASE_URL = 'https://api.oluwasetemi.dev'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const todoAPI = {
  getTodos: async (page = 1, limit = 10) => {
    const response = await api.get(`/tasks?page=${page}&limit=${limit}`)
    const tasks = response.data.data || response.data.tasks || response.data
    const rawData = response.data
    console.log('🔍 RAW API:', JSON.stringify(rawData, null, 2))

    const total = rawData.total || rawData.count || rawData.meta?.total || tasks.length

    const totalPages =
      rawData.totalPages ||
      rawData.total_pages ||
      rawData.meta?.totalPages ||
      Math.ceil(total / limit) ||
      1
    return {
      data: Array.isArray(tasks)
        ? tasks.map((task: any) => ({
            id: task.id,
            title: task.name || task.title,
            description: task.description,
            completed: task.status === 'DONE' || task.completed === true,
            status: task.status,
            priority: task.priority,
            createdAt: task.createdAt,
            updatedAt: task.updatedAt,
          }))
        : [],
      meta: { totalPages, currentPage: page, total, limit },
    }
  },

  createTodo: async (data: any) => {
    const response = await api.post('/tasks', {
      name: data.title,
      description: data.description || null,
      status: data.completed ? 'DONE' : 'TODO',
      priority: data.priority || 'MEDIUM',
    })
    return response.data
  },

  updateTodo: async (id: string, data: any) => {
    const response = await api.patch(`/tasks/${id}`, {
      name: data.title,
      description: data.description || null,
      status: data.completed ? 'DONE' : 'TODO',
      priority: data.priority || 'MEDIUM',
    })
    return response.data
  },

  deleteTodo: async (id: string) => {
    await api.delete(`/tasks/${id}`)
  },
}

export const authAPI = {
  register: async (userData: any) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  login: async (credentials: any) => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  logout: async () => {
    await api.post('/auth/logout')
  },
}
