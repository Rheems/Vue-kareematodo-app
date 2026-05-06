<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-8">
    <div class="max-w-6xl mx-auto px-4">

      <!-- Hero Section -->
      <div class="bg-gradient-to-r from-amber-700 to-amber-900 rounded-2xl p-8 mb-8 text-white shadow-xl">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 class="text-3xl font-bold mb-2">
              Welcome back, {{ auth.user?.name?.split(' ')[0] }}! 👋
            </h2>
            <p class="text-amber-200 text-lg">
              You have
              <span class="font-bold text-white">
                {{ filteredTodos.filter(t => !t.completed).length }}
              </span>
              pending tasks today
            </p>
          </div>
          <div class="bg-white/20 rounded-2xl p-6 text-center">
            <p class="text-4xl font-bold">{{ filteredTodos.length }}</p>
            <p class="text-amber-200 text-sm mt-1">Total Tasks</p>
          </div>
        </div>
      </div>

      <!-- Header -->
      <div class="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-4xl font-bold text-amber-900 mb-2">My Todos</h1>
          <p class="text-amber-700">Manage your tasks efficiently</p>
        </div>
        <div class="flex gap-3">
          <button
            @click="isCreateModalOpen = true"
            class="bg-gradient-to-r from-amber-700 to-amber-900 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:from-amber-800 hover:to-amber-950 transition"
          >
            + New Todo
          </button>
          <button
            @click="handleLogout"
            class="bg-red-100 text-red-700 px-6 py-3 rounded-xl font-medium hover:bg-red-200 transition"
          >
            Logout
          </button>
        </div>
      </div>

      <!-- Search & Filter -->
      <div class="bg-white rounded-xl shadow-md p-6 mb-6 border border-amber-200">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            v-model="search"
            type="text"
            placeholder="Search..."
            class="px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select
            v-model="filter"
            class="px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">All Todos</option>
            <option value="complete">Completed</option>
            <option value="incomplete">Incomplete</option>
          </select>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div class="bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl p-6 text-white shadow-lg">
          <p class="text-amber-100 text-sm font-medium">Total Tasks</p>
          <p class="text-3xl font-bold mt-1">{{ filteredTodos.length }}</p>
        </div>
        <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <p class="text-green-100 text-sm font-medium">Completed</p>
          <p class="text-3xl font-bold mt-1">{{ filteredTodos.filter((t) => t.completed).length }}</p>
        </div>
        <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <p class="text-orange-100 text-sm font-medium">Pending</p>
          <p class="text-3xl font-bold mt-1">{{ filteredTodos.filter((t) => !t.completed).length }}</p>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="text-center py-12">
        <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-700 mx-auto"></div>
        <p class="mt-4 text-amber-900 font-medium">Loading...</p>
      </div>

      <!-- Todo List -->
      <div v-else class="space-y-4 mb-8">
        <div
          v-if="filteredTodos.length === 0"
          class="bg-white rounded-xl p-12 text-center shadow-lg border border-amber-200"
        >
          <p class="text-amber-600 text-lg">No todos found</p>
        </div>

        <div
          v-for="todo in filteredTodos"
          :key="todo.id"
          class="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border border-amber-100"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
              <p class="text-xl font-semibold text-amber-900">{{ todo.title }}</p>
              <p v-if="todo.description" class="text-amber-700 mt-2">{{ todo.description }}</p>
            </div>
            <span
              :class="todo.completed
                ? 'bg-green-100 text-green-700'
                : 'bg-orange-100 text-orange-700'"
              class="px-4 py-1 rounded-full text-sm font-medium"
            >
              {{ todo.completed ? "Done" : "Pending" }}
            </span>
          </div>
          <div class="flex gap-3 mt-4 pt-4 border-t border-amber-100">
            <button
              @click="openEditModal(todo)"
              class="flex-1 bg-amber-100 text-amber-800 px-4 py-2 rounded-lg hover:bg-amber-200 transition font-medium"
            >
              Edit
            </button>
            <button
              @click="openDeleteModal(todo)"
              class="flex-1 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div class="bg-white rounded-xl shadow-lg p-6 border border-amber-200">
        <div class="flex items-center justify-center gap-6">
          <button
            @click="page > 1 && page--"
            :disabled="page <= 1"
            :class="page <= 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-amber-700 to-amber-900 text-white hover:from-amber-800 hover:to-amber-950'"
            class="px-6 py-3 rounded-lg font-semibold transition"
          >
            ← Previous
          </button>

          <div class="px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-900 text-white rounded-lg font-bold">
            Page {{ page }} of {{ totalPages }}
          </div>

          <button
            @click="page < totalPages && page++"
            :disabled="page >= totalPages"
            :class="page >= totalPages
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-amber-700 to-amber-900 text-white hover:from-amber-800 hover:to-amber-950'"
            class="px-6 py-3 rounded-lg font-semibold transition"
          >
            Next →
          </button>
        </div>
      </div>

    </div>

    <!-- Create Modal -->
    <div v-if="isCreateModalOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        <h3 class="text-xl font-bold text-amber-900 mb-4">Create New Todo</h3>
        <div class="space-y-4">
          <input
            v-model="form.title"
            type="text"
            placeholder="Title *"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            v-model="form.description"
            type="text"
            placeholder="Description (optional)"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select
            v-model="form.priority"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="LOW">Low Priority</option>
            <option value="MEDIUM">Medium Priority</option>
            <option value="HIGH">High Priority</option>
          </select>
          <div class="flex gap-3">
            <button
              @click="handleCreate"
              class="flex-1 bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800 transition font-medium"
            >
              Create
            </button>
            <button
              @click="isCreateModalOpen = false"
              class="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Modal -->
    <div v-if="isEditModalOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        <h3 class="text-xl font-bold text-amber-900 mb-4">Edit Todo</h3>
        <div class="space-y-4">
          <input
            v-model="form.title"
            type="text"
            placeholder="Title *"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            v-model="form.description"
            type="text"
            placeholder="Description (optional)"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select
            v-model="form.priority"
            class="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="LOW">Low Priority</option>
            <option value="MEDIUM">Medium Priority</option>
            <option value="HIGH">High Priority</option>
          </select>
          <div class="flex gap-3">
            <button
              @click="handleUpdate"
              class="flex-1 bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800 transition font-medium"
            >
              Update
            </button>
            <button
              @click="isEditModalOpen = false"
              class="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Modal -->
    <div v-if="isDeleteModalOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        <h3 class="text-xl font-bold text-red-700 mb-4">Delete Todo</h3>
        <p class="text-gray-700 mb-6">
          Are you sure you want to delete <strong>{{ selectedTodo?.title }}</strong>?
        </p>
        <div class="flex gap-3">
          <button
            @click="handleDelete"
            class="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-medium"
          >
            Delete
          </button>
          <button
            @click="isDeleteModalOpen = false"
            class="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import { todoAPI } from "../utils/api";
import { useAuthStore } from "../stores/auth";
import type { Todo } from "../types";

const router = useRouter();
const auth = useAuthStore();
const queryClient = useQueryClient();

const page = ref(1);
const search = ref("");
const filter = ref("all");
const isCreateModalOpen = ref(false);
const isEditModalOpen = ref(false);
const isDeleteModalOpen = ref(false);
const selectedTodo = ref<Todo | null>(null);
const form = ref({
  title: "",
  description: "",
  priority: "MEDIUM",
  completed: false,
});

const { data, isLoading } = useQuery({
  queryKey: ["todos", page],
  queryFn: () => todoAPI.getTodos(page.value, 10),
});

const totalPages = computed(() => data.value?.meta?.totalPages || 1);

const filteredTodos = computed(() => {
  return (data.value?.data || []).filter((todo: Todo) => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(search.value.toLowerCase());
    const matchesFilter =
      filter.value === "all" ||
      (filter.value === "complete" && todo.completed) ||
      (filter.value === "incomplete" && !todo.completed);
    return matchesSearch && matchesFilter;
  });
});

const createMutation = useMutation({
  mutationFn: todoAPI.createTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
    isCreateModalOpen.value = false;
    form.value = { title: "", description: "", priority: "MEDIUM", completed: false };
  },
});

const updateMutation = useMutation({
  mutationFn: ({ id, data }: { id: string; data: any }) =>
    todoAPI.updateTodo(id, data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
    isEditModalOpen.value = false;
    selectedTodo.value = null;
  },
});

const deleteMutation = useMutation({
  mutationFn: todoAPI.deleteTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
    isDeleteModalOpen.value = false;
    selectedTodo.value = null;
  },
});

function openEditModal(todo: Todo) {
  selectedTodo.value = todo;
  form.value = {
    title: todo.title,
    description: todo.description || "",
    priority: todo.priority || "MEDIUM",
    completed: todo.completed,
  };
  isEditModalOpen.value = true;
}

function openDeleteModal(todo: Todo) {
  selectedTodo.value = todo;
  isDeleteModalOpen.value = true;
}

function handleCreate() {
  if (!form.value.title) return;
  createMutation.mutate(form.value);
}

function handleUpdate() {
  if (!selectedTodo.value) return;
  updateMutation.mutate({ id: selectedTodo.value.id, data: form.value });
}

function handleDelete() {
  if (!selectedTodo.value) return;
  deleteMutation.mutate(selectedTodo.value.id);
}

function handleLogout() {
  auth.logout();
  router.push("/login");
}
</script>