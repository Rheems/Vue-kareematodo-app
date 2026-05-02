<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100"
  >
    <div
      class="max-w-md w-full space-y-8 p-8 bg-white rounded-2xl shadow-xl border border-amber-200"
    >
      <h2 class="text-3xl font-extrabold text-amber-900 text-center">Create your account</h2>
      <p class="text-center text-sm text-amber-700">
        Already have an account?
        <RouterLink to="/login" class="font-medium text-amber-800 underline">Sign in</RouterLink>
      </p>

      <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
        <p class="text-sm text-red-800">{{ error }}</p>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-amber-900 mb-1">Full Name *</label>
          <input
            v-model="name"
            type="text"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none"
            placeholder="Enter your full name"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-amber-900 mb-1">Email address *</label>
          <input
            v-model="email"
            type="email"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-amber-900 mb-1">Password *</label>
          <input
            v-model="password"
            type="password"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none"
            placeholder="Min 8 chars with special character"
          />
          <p class="mt-1 text-xs text-amber-600">💡 Must include: @$!%*?& (at least one)</p>
        </div>
        <div>
          <label class="block text-sm font-medium text-amber-900 mb-1">Confirm Password *</label>
          <input
            v-model="confirmPassword"
            type="password"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none"
            placeholder="Confirm your password"
          />
        </div>
        <button
          @click="handleSignup"
          :disabled="isLoading"
          class="w-full py-3 bg-gradient-to-r from-amber-700 to-amber-900 text-white rounded-lg font-medium disabled:opacity-50"
        >
          {{ isLoading ? 'Creating account...' : 'Create account' }}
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

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const isLoading = ref(false)

async function handleSignup() {
  error.value = ''
  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match'
    return
  }
  isLoading.value = true
  const result = await auth.register(name.value, email.value, password.value)
  if (result.success) {
    router.push('/')
  } else {
    error.value = result.error
  }
  isLoading.value = false
}
</script>
