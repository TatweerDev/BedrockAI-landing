<template>
  <div class="bg-black min-h-screen">
    <Header />
    <HeroSection />
    <AboutSection />
    <CourseSection />
    <FAQSection />
    <PromoSection />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import Header from '../components/Header.vue'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import CourseSection from '../components/CourseSection.vue'
import FAQSection from '../components/FAQSection.vue'
import PromoSection from '../components/PromoSection.vue'
import Footer from '../components/Footer.vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const { initScrollAnimation } = useScrollAnimation()

onMounted(() => {
  // Initialize scroll animations after component mount
  setTimeout(initScrollAnimation, 100)
})
</script>