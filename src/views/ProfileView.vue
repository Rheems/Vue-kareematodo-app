<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-8">
    <div class="max-w-md mx-auto px-4">
      <h1 class="text-3xl font-bold text-amber-900 mb-6">My Profile</h1>

      <div class="bg-white rounded-2xl shadow-xl p-8 border border-amber-200">
        <!-- Avatar -->
        <div class="flex items-center gap-4 mb-6">
          <div class="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-bold">
            {{ userInitial }}
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-800">{{ user?.name }}</h2>
            <p class="text-gray-500">{{ user?.email }}</p>
          </div>
        </div>

        <hr class="mb-6" />

        <!-- User ID -->
        <div class="mb-4">
          <p class="text-gray-500 text-sm">User ID:</p>
          <p class="bg-gray-100 rounded-lg px-3 py-2 text-sm font-mono mt-1">{{ user?.id }}</p>
        </div>

        <!-- Member Since -->
        <div class="mb-6">
          <p class="text-gray-500 text-sm">Member since:</p>
          <p class="font-medium mt-1">{{ memberSince }}</p>
        </div>

        <hr class="mb-6" />

        <!-- Sign Out -->
        <button
          @click="handleLogout"
          class="w-full bg-red-500 text-white py-3 rounded-xl font-medium hover:bg-red-600 transition"
        >
          Sign Out
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const auth = useAuthStore();
const user = computed(() => auth.user);

const userInitial = computed(() => {
  return user.value?.name?.charAt(0).toUpperCase() || "U";
});

const memberSince = computed(() => {
  return new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});

function handleLogout() {
  auth.logout();
  router.push("/login");
}
</script>