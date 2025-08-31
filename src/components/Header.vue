<template>
  <header class="fixed top-0 w-full z-50 transition-all duration-300" :class="headerClass">
    <nav class="container mx-auto px-4 py-2">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 relative">
            <!-- BedrockAI Logo Recreation -->
            <svg viewBox="0 0 100 100" class="w-full h-full text-white">
              <path d="M20,20 L50,5 L80,20 L80,50 L50,65 L20,50 Z" fill="none" stroke="currentColor" stroke-width="3"/>
              <path d="M30,30 L50,20 L70,30 L70,50 L50,60 L30,50 Z" fill="currentColor" opacity="0.6"/>
              <path d="M35,35 L50,28 L65,35 L65,45 L50,52 L35,45 Z" fill="none" stroke="currentColor" stroke-width="2"/>
            </svg>
          </div>
          <span class="text-lg font-bold text-white font-serif">BEDROCK</span>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <a href="#home" class="nav-link text-gray-300 hover:text-white">{{ t('nav.home') }}</a>
          <a href="#about" class="nav-link text-gray-300 hover:text-white">{{ t('nav.about') }}</a>
          <a href="#course" class="nav-link text-gray-300 hover:text-white">{{ t('nav.course') }}</a>
          <a href="#contact" class="nav-link text-gray-300 hover:text-white">{{ t('nav.contact') }}</a>
        </div>

        <!-- Language Toggle -->
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2 bg-dark-100 rounded-full p-1">
            <button
              @click="setLanguage('ru')"
              :class="[
                'px-3 py-1 rounded-full text-sm font-medium transition-all duration-200',
                isRussian ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'
              ]"
            >
              RU
            </button>
            <button
              @click="setLanguage('en')"
              :class="[
                'px-3 py-1 rounded-full text-sm font-medium transition-all duration-200',
                isEnglish ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'
              ]"
            >
              EN
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button @click="toggleMobileMenu" class="md:hidden text-white p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <div v-if="mobileMenuOpen" class="md:hidden mt-4 pb-4 border-t border-gray-700">
        <div class="flex flex-col space-y-4 pt-4">
          <a href="#home" class="text-gray-300 hover:text-white transition-colors" @click="closeMobileMenu">{{ t('nav.home') }}</a>
          <a href="#about" class="text-gray-300 hover:text-white transition-colors" @click="closeMobileMenu">{{ t('nav.about') }}</a>
          <a href="#course" class="text-gray-300 hover:text-white transition-colors" @click="closeMobileMenu">{{ t('nav.course') }}</a>
          <a href="#contact" class="text-gray-300 hover:text-white transition-colors" @click="closeMobileMenu">{{ t('nav.contact') }}</a>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t, setLanguage, isRussian, isEnglish } = useI18n()

const scrollY = ref(0)
const mobileMenuOpen = ref(false)

const headerClass = computed(() => ({
  'glass-effect': scrollY.value > 50,
  'bg-transparent': scrollY.value <= 50
}))

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const handleScroll = () => {
  scrollY.value = window.scrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>