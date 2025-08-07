<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-2xl mx-auto py-8 px-4">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center gap-4 mb-4">
          <router-link to="/tasks">
            <Button variant="outline">← Back to Tasks</Button>
          </router-link>
        </div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Create New Task</h1>
        <p class="text-gray-600">Add a new task to your list</p>
      </div>

      <!-- Form -->
      <Card>
        <CardHeader>
          <CardTitle>Task Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <!-- Title Field -->
            <div>
              <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                id="title"
                v-model="formData.title"
                type="text"
                required
                placeholder="Enter task title..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <!-- Description Field -->
            <div>
              <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                v-model="formData.description"
                rows="4"
                placeholder="Enter task description (optional)..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              />
            </div>

            <!-- Error Message -->
            <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-md">
              <p class="text-sm text-red-600">{{ error }}</p>
            </div>

            <!-- Form Actions -->
            <div class="flex gap-4 pt-4">
              <Button 
                type="submit" 
                :disabled="loading || !formData.title.trim()"
                class="flex-1"
              >
                {{ loading ? 'Creating...' : 'Create Task' }}
              </Button>
              <router-link to="/tasks">
                <Button variant="outline" :disabled="loading">
                  Cancel
                </Button>
              </router-link>
            </div>
          </form>
        </CardContent>
      </Card>

      <!-- Info Card -->
      <Card class="mt-6">
        <CardContent class="text-center py-6">
          <h3 class="text-lg font-medium text-gray-900 mb-2">Ready to get organized?</h3>
          <p class="text-gray-600">
            Create your task with a clear title and optional description. 
            You can always edit it later!
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { Card, CardHeader, CardTitle, CardContent, Button } from '../components/ui'
import { tasksApi } from '../api/tasks'
import type { CreateTaskRequest } from '../../../../packages/shared/src/types/task'

const router = useRouter()

const formData = reactive<CreateTaskRequest>({
  title: '',
  description: '',
})

const loading = ref(false)
const error = ref<string | null>(null)

const handleSubmit = async () => {
  if (!formData.title.trim()) {
    error.value = 'Title is required'
    return
  }

  loading.value = true
  error.value = null

  const response = await tasksApi.createTask({
    title: formData.title.trim(),
    description: formData.description?.trim() || undefined,
  })

  if (response.success) {
    // Redirect to tasks page on success
    router.push('/tasks')
  } else {
    error.value = response.error || 'Failed to create task'
  }

  loading.value = false
}
</script>
