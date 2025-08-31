<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useScrollAnimation } from './composables/useScrollAnimation'

const { initScrollAnimation } = useScrollAnimation()

onMounted(() => {
  initScrollAnimation()
})
</script>