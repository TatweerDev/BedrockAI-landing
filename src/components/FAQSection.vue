<template>
  <section class="py-20 bg-black">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto section-container p-8">
        <h2 class="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient animate-on-scroll font-serif">
          {{ t('faq.title') }}
        </h2>

        <div class="space-y-4">
          <div 
            v-for="(faq, index) in faqs" 
            :key="index"
            class="bg-dark-100 rounded-xl border border-gray-700 overflow-hidden animate-on-scroll"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <button
              @click="toggleFAQ(index)"
              class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-dark-200 transition-colors duration-200"
            >
              <h3 class="text-lg font-semibold text-white">{{ faq.question }}</h3>
              <svg 
                class="w-5 h-5 text-gray-400 transition-transform duration-200"
                :class="{ 'rotate-180': openFAQs.includes(index) }"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div 
              v-if="openFAQs.includes(index)"
              class="px-6 pb-4 text-gray-300 border-t border-gray-700 pt-4"
            >
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const openFAQs = ref<number[]>([])

const toggleFAQ = (index: number) => {
  const currentIndex = openFAQs.value.indexOf(index)
  if (currentIndex > -1) {
    openFAQs.value.splice(currentIndex, 1)
  } else {
    openFAQs.value.push(index)
  }
}

const faqs = computed(() => [
  {
    question: t('faq.question1'),
    answer: t('faq.answer1')
  },
  {
    question: t('faq.question2'),
    answer: t('faq.answer2')
  },
  {
    question: t('faq.question3'),
    answer: t('faq.answer3')
  }
])
</script>