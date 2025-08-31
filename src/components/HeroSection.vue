<template>
  <section id="home" class="relative h-screen flex items-center justify-center overflow-hidden">
    <!-- Background Video -->
    <video
      autoplay
      muted
      loop
      class="absolute inset-0 w-full h-full hero-video object-cover"
    >
      <source src="https://player.vimeo.com/external/372095050.sd.mp4?s=e90dcaba73c19d0e36f03406b47017cd1d1b6eb2&profile_id=164&oauth2_token_id=57447761" type="video/mp4">
    </video>

    <!-- Overlay -->
    <div class="absolute inset-0 bg-black bg-opacity-60"></div>

    <!-- Content -->
    <div class="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <h1 class="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up font-serif">
        <span class="text-gradient">{{ t('hero.title') }}</span>
      </h1>
      
      <p class="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in-up" style="animation-delay: 0.2s;">
        {{ t('hero.subtitle') }}
      </p>
      
      <div class="animate-fade-in-up" style="animation-delay: 0.4s;">
        <router-link 
          to="/register" 
          class="btn-primary inline-block px-8 py-4 rounded-lg text-lg font-semibold text-white hover:scale-105 transition-all duration-300"
        >
          {{ t('hero.cta') }}
        </router-link>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>