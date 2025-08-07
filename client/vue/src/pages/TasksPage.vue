<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Loading State -->
    <div v-if="loading" class="min-h-screen bg-gray-50 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Loading tasks...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="min-h-screen bg-gray-50 flex items-center justify-center">
      <Card class="max-w-md w-full">
        <CardHeader>
          <CardTitle class="text-red-600">Error</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-gray-600 mb-4">{{ error }}</p>
          <Button @click="reloadPage">
            Try Again
          </Button>
        </CardContent>
      </Card>
    </div>

    <!-- Main Content -->
    <div v-else class="max-w-4xl mx-auto py-8 px-4">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Task Manager</h1>
        <p class="text-gray-600">Manage your tasks efficiently</p>
      </div>

      <!-- Actions -->
      <div class="mb-6 flex justify-between items-center">
        <h2 class="text-xl font-semibold text-gray-900">
          All Tasks ({{ tasks.length }})
        </h2>
        <router-link to="/tasks/create">
          <Button>Create New Task</Button>
        </router-link>
      </div>

      <!-- Tasks List -->
      <div v-if="tasks.length === 0">
        <Card>
          <CardContent class="text-center py-8">
            <p class="text-gray-500 mb-4">No tasks found</p>
            <router-link to="/tasks/create">
              <Button>Create Your First Task</Button>
            </router-link>
          </CardContent>
        </Card>
      </div>
      
      <div v-else class="grid gap-4">
        <Card 
          v-for="task in tasks" 
          :key="task.id" 
          class="hover:shadow-md transition-shadow"
        >
          <CardContent>
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-2">
                  <div
                    :class="`w-3 h-3 rounded-full ${
                      task.completed ? 'bg-green-500' : 'bg-yellow-500'
                    }`"
                  />
                  <h3 class="text-lg font-medium text-gray-900">
                    {{ task.title }}
                  </h3>
                  <span
                    :class="`px-2 py-1 text-xs rounded-full ${
                      task.completed
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`"
                  >
                    {{ task.completed ? 'Completed' : 'Pending' }}
                  </span>
                </div>
                <p v-if="task.description" class="text-gray-600 mb-3">
                  {{ task.description }}
                </p>
                <div class="flex gap-4 text-sm text-gray-500">
                  <span>Created: {{ formatDate(task.createdAt) }}</span>
                  <span>Updated: {{ formatDate(task.updatedAt) }}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Card, CardHeader, CardTitle, CardContent, Button } from '../components/ui'
import { tasksApi } from '../api/tasks'
import type { Task } from '../../../../packages/shared/src/types/task'

const tasks = ref<Task[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const fetchTasks = async () => {
  loading.value = true
  error.value = null
  
  const response = await tasksApi.getAllTasks()
  
  if (response.success && response.data) {
    tasks.value = response.data
  } else {
    error.value = response.error || 'Failed to fetch tasks'
  }
  
  loading.value = false
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

const reloadPage = () => {
  window.location.reload()
}

onMounted(() => {
  fetchTasks()
})
</script>
