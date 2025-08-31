<template>
  <footer class="bg-black border-t border-gray-800 py-12">
    <div class="container mx-auto px-4">
      <div class="flex flex-col md:flex-row items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center space-x-3 mb-6 md:mb-0">
          <div class="w-8 h-8 relative">
            <svg viewBox="0 0 100 100" class="w-full h-full text-white">
              <path d="M20,20 L50,5 L80,20 L80,50 L50,65 L20,50 Z" fill="none" stroke="currentColor" stroke-width="3"/>
              <path d="M30,30 L50,20 L70,30 L70,50 L50,60 L30,50 Z" fill="currentColor" opacity="0.6"/>
              <path d="M35,35 L50,28 L65,35 L65,45 L50,52 L35,45 Z" fill="none" stroke="currentColor" stroke-width="2"/>
            </svg>
          </div>
          <span class="text-lg font-bold text-white font-serif">BEDROCK</span>
        </div>

        <!-- Links and Year -->
        <div class="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
          <span class="text-gray-400">© {{ currentYear }} BedrockAI</span>
          <button 
            @click="showLegalModal = true"
            class="text-gray-400 hover:text-white transition-colors"
          >
            {{ t('footer.legal') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Legal Modal -->
    <div 
      v-if="showLegalModal" 
      class="fixed inset-0 z-50 flex items-center justify-center modal-backdrop"
      @click="showLegalModal = false"
    >
      <div 
        class="bg-dark-100 rounded-2xl p-8 max-w-2xl mx-4 max-h-[80vh] overflow-y-auto border border-gray-700"
        @click.stop
      >
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-2xl font-bold text-white">{{ t('legal.title') }}</h3>
          <button 
            @click="showLegalModal = false"
            class="text-gray-400 hover:text-white transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- FAQ Section -->
        <div class="mb-8">
          <h4 class="text-xl font-semibold text-white mb-4">{{ t('legal.faq.title') }}</h4>
          <div class="space-y-4">
            <div class="bg-dark-200 rounded-lg p-4">
              <h5 class="font-semibold text-white mb-2">{{ t('legal.faq.q1') }}</h5>
              <p class="text-gray-300">{{ t('legal.faq.a1') }}</p>
            </div>
            <div class="bg-dark-200 rounded-lg p-4">
              <h5 class="font-semibold text-white mb-2">{{ t('legal.faq.q2') }}</h5>
              <p class="text-gray-300">{{ t('legal.faq.a2') }}</p>
            </div>
          </div>
        </div>

        <!-- Terms Section -->
        <div>
          <h4 class="text-xl font-semibold text-white mb-4">{{ t('legal.terms.title') }}</h4>
          <p class="text-gray-300">{{ t('legal.terms.content') }}</p>
        </div>

        <div class="mt-8 text-center">
          <button 
            @click="showLegalModal = false"
            class="btn-primary px-6 py-3 rounded-lg font-semibold text-white"
          >
            {{ t('footer.close') }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const showLegalModal = ref(false)
const currentYear = computed(() => new Date().getFullYear())
</script>