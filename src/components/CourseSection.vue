<template>
  <section id="course" class="py-20 bg-dark-50">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto section-container p-8">
        <h2 class="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient animate-on-scroll font-serif">
          {{ t('course.title') }}
        </h2>

        <!-- Course Topics with Step-by-Step Reveal -->
        <div class="space-y-16 mb-16">
          <div 
            v-for="(topic, index) in courseTopics" 
            :key="index"
            class="course-block flex items-center animate-on-scroll opacity-0"
            :class="index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'"
            :style="`animation-delay: ${index * 0.3}s`"
          >
            <div class="w-1/2 pr-8" :class="index % 2 === 0 ? 'pr-8' : 'pl-8 pr-0'">
              <img 
                :src="topic.image" 
                :alt="topic.title"
                class="w-full h-64 object-cover rounded-xl shadow-2xl"
              />
            </div>
            <div class="w-1/2 pl-8" :class="index % 2 === 0 ? 'pl-8' : 'pr-8 pl-0'">
              <h3 class="text-2xl font-bold text-white mb-4 font-serif">{{ topic.title }}</h3>
              <p class="text-gray-300 text-lg leading-relaxed">{{ topic.description }}</p>
            </div>
          </div>
        </div>

        <!-- Course Details -->
        <div class="bg-gradient-to-r from-dark-100 to-dark-200 rounded-2xl p-8 animate-on-scroll border border-gray-700">
          <div class="grid md:grid-cols-3 gap-8 text-center">
            <div class="space-y-2">
              <div class="w-16 h-16 bg-primary-500 rounded-full mx-auto flex items-center justify-center mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-white">{{ t('course.duration') }}</h4>
            </div>
            
            <div class="space-y-2">
              <div class="w-16 h-16 bg-accent-500 rounded-full mx-auto flex items-center justify-center mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-white">{{ t('course.price') }}</h4>
            </div>
            
            <div class="space-y-2">
              <div class="w-16 h-16 bg-purple-500 rounded-full mx-auto flex items-center justify-center mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12l2 7H5l-2-7zm0 0L1 3m6 16a2 2 0 100-4 2 2 0 000 4zm8 0a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-white">{{ t('course.language') }}</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const courseTopics = computed(() => [
  {
    title: t('course.websites'),
    description: 'Learn to build modern websites using AI tools and automation. Master no-code platforms, AI-powered design tools, and automated deployment systems.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: t('course.media'),
    description: 'Master AI-powered content creation for visual media. Create stunning videos, images, and designs using cutting-edge AI tools and techniques.',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: t('course.social'),
    description: 'Leverage AI for social media strategy and automation. Learn to create engaging content, automate posting, and analyze performance metrics.',
    image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: t('course.automation'),
    description: 'Streamline business operations with intelligent automation. Implement AI-driven workflows, chatbots, and process optimization systems.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: t('course.more'),
    description: 'Explore advanced AI applications and emerging technologies. Dive into machine learning, data analysis, and future AI trends.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
])
</script>