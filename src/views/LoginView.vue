<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100"
  >
    <div
      class="max-w-md w-full space-y-8 p-8 bg-white rounded-2xl shadow-xl border border-amber-200"
    >
      <h2 class="text-3xl font-extrabold text-amber-900 text-center">Sign in to your account</h2>
      <p class="text-center text-sm text-amber-700">
        Or
        <RouterLink to="/signup" class="font-medium text-amber-800 underline"
          >create a new account</RouterLink
        >
      </p>

      <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
        <p class="text-sm text-red-800">{{ error }}</p>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-amber-900 mb-1">Email address *</label>
          <input
            v-model="email"
            type="email"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-amber-500"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-amber-900 mb-1">Password *</label>
          <input
            v-model="password"
            type="password"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-amber-500"
            placeholder="Enter your password"
          />
        </div>
        <button
          @click="handleLogin"
          :disabled="isLoading"
          class="w-full py-3 bg-gradient-to-r from-amber-700 to-amber-900 text-white rounded-lg font-medium hover:from-amber-800 hover:to-amber-950 transition disabled:opacity-50"
        >
          {{ isLoading ? 'Signing in...' : 'Sign in' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)

async function handleLogin() {
  error.value = ''
  isLoading.value = true
  const result = await auth.login(email.value, password.value)
  if (result.success) {
    router.push('/')
  } else {
    error.value = result.error
  }
  isLoading.value = false
}
</script>
