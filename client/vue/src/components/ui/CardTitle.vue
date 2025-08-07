<template>
  <h3 :class="`text-lg font-semibold text-gray-900 ${$props.class}`">
    <slot />
  </h3>
</template>

<script setup lang="ts">
interface CardTitleProps {
  class?: string
}

withDefaults(defineProps<CardTitleProps>(), {
  class: ''
})
</script>
