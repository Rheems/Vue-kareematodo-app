import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authAPI } from '../utils/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || '')
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const isAuthenticated = ref(!!token.value)

  async function login(email: string, password: string) {
    try {
      const response = await authAPI.login({ email, password })
      token.value = response.accessToken
      user.value = response.user
      isAuthenticated.value = true
      localStorage.setItem('token', response.accessToken)
      localStorage.setItem('user', JSON.stringify(response.user))
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  async function register(name: string, email: string, password: string) {
    try {
      const response = await authAPI.register({ name, email, password })
      token.value = response.accessToken
      user.value = response.user
      isAuthenticated.value = true
      localStorage.setItem('token', response.accessToken)
      localStorage.setItem('user', JSON.stringify(response.user))
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  function logout() {
    token.value = ''
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return { token, user, isAuthenticated, login, register, logout }
})
