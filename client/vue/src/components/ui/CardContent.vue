<template>
  <div :class="`text-gray-600 ${$props.class}`">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface CardContentProps {
  class?: string
}

withDefaults(defineProps<CardContentProps>(), {
  class: ''
})
</script>
