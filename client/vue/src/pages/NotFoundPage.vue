<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">404</h1>
      <p class="text-gray-600 mb-4">Page not found</p>
      <router-link to="/tasks">
        <Button>Go to Tasks</Button>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from '../components/ui'
</script>
