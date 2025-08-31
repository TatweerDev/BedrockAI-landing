<template>
  <section class="py-20 bg-gradient-to-r from-primary-900 via-purple-900 to-primary-900">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto text-center section-container p-8">
        <h2 class="text-4xl md:text-5xl font-bold mb-8 text-white animate-on-scroll font-serif">
          {{ t('promo.title') }}
        </h2>
        
        <div class="bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl p-8 border border-primary-500 border-opacity-30 animate-on-scroll" style="animation-delay: 0.2s;">
          <div class="flex items-center justify-center mb-6">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center animate-pulse-glow">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
          </div>
          
          <p class="text-xl text-gray-200 leading-relaxed">
            {{ t('promo.description') }}
          </p>
        </div>

        <div class="mt-12 animate-on-scroll" style="animation-delay: 0.4s;">
          <router-link 
            to="/register" 
            class="btn-primary inline-block px-10 py-5 rounded-lg text-xl font-semibold text-white hover:scale-105 transition-all duration-300"
          >
            {{ t('hero.cta') }}
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>