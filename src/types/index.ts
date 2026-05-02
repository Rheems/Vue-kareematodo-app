export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  status?: string
  priority?: string
  createdAt?: string
  updatedAt?: string
}

export interface TodoFormData {
  title: string
  description?: string
  completed: boolean
  priority?: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: {
    id: string
    name: string
    email: string
  }
}
