<template>
  <div :class="`mb-4 ${$props.class}`">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface CardHeaderProps {
  class?: string
}

withDefaults(defineProps<CardHeaderProps>(), {
  class: ''
})
</script>
