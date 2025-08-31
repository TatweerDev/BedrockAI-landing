<template>
  <section id="about" class="py-20 bg-gradient-to-b from-black to-dark-50">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto text-center section-container p-8">
        <h2 class="text-4xl md:text-5xl font-bold mb-8 text-gradient animate-on-scroll font-serif">
          {{ t('about.title') }}
        </h2>
        
        <p class="text-xl text-gray-300 leading-relaxed animate-on-scroll" style="animation-delay: 0.2s;">
          {{ t('about.description') }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>