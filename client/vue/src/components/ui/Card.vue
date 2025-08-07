<template>
  <div :class="classes">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface CardProps {
  class?: string
  padding?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<CardProps>(), {
  class: '',
  padding: 'md'
})

const classes = computed(() => {
  const baseClasses = 'bg-white rounded-lg border border-gray-200 shadow-sm'
  
  const paddingClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  }

  return [
    baseClasses,
    paddingClasses[props.padding],
    props.class,
  ].join(' ')
})
</script>
