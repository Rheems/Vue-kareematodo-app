<template>
  <nav class="bg-gradient-to-r from-amber-800 to-amber-900 text-white px-6 py-4 shadow-lg">
    <div class="max-w-6xl mx-auto flex items-center justify-between">
      
      <!-- Logo -->
      <div class="flex items-center gap-2">
        <span class="text-2xl font-bold">📋 Todo</span>
      </div>

      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center gap-6">
        <RouterLink
          to="/"
          class="hover:text-amber-200 transition font-medium"
        >
          🏠 Home
        </RouterLink>
        <RouterLink
          to="/profile"
          class="hover:text-amber-200 transition font-medium"
        >
          👤 Profile
        </RouterLink>
      </div>

      <!-- Mobile Menu Button -->
      <button
        @click="isMenuOpen = !isMenuOpen"
        class="md:hidden text-white focus:outline-none"
      >
        <span v-if="!isMenuOpen">☰</span>
        <span v-else>✕</span>
      </button>

    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="md:hidden mt-4 space-y-2 pb-2">
      <RouterLink
        to="/"
        @click="isMenuOpen = false"
        class="block px-4 py-2 hover:bg-amber-700 rounded-lg transition"
      >
        🏠 Home
      </RouterLink>
      <RouterLink
        to="/profile"
        @click="isMenuOpen = false"
        class="block px-4 py-2 hover:bg-amber-700 rounded-lg transition"
      >
        👤 Profile
      </RouterLink>
    </div>

  </nav>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";

const isMenuOpen = ref(false);
</script>