<template>
  <div class="min-h-screen bg-gradient-to-br from-black to-dark-50 flex items-center justify-center py-12">
    <div class="container mx-auto px-4">
      <div class="max-w-2xl mx-auto">
        <!-- Back Button -->
        <div class="mb-8">
          <router-link 
            to="/" 
            class="inline-flex items-center text-gray-400 hover:text-white transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            {{ t('register.back') }}
          </router-link>
        </div>

        <!-- Registration Form -->
        <div class="section-container p-8">
          <h1 class="text-3xl md:text-4xl font-bold text-center mb-8 text-gradient font-serif">
            {{ t('register.title') }}
          </h1>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-300 mb-2">
                {{ t('register.name') }}
              </label>
              <input
                v-model="form.name"
                type="text"
                id="name"
                required
                class="w-full px-4 py-3 bg-dark-100 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 transition-all duration-200"
                :placeholder="t('register.name')"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-300 mb-2">
                {{ t('register.email') }}
              </label>
              <input
                v-model="form.email"
                type="email"
                id="email"
                required
                class="w-full px-4 py-3 bg-dark-100 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 transition-all duration-200"
                :placeholder="t('register.email')"
              />
            </div>

            <div>
              <label for="phone" class="block text-sm font-medium text-gray-300 mb-2">
                {{ t('register.phone') }}
              </label>
              <input
                v-model="form.phone"
                type="tel"
                id="phone"
                required
                class="w-full px-4 py-3 bg-dark-100 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 transition-all duration-200"
                :placeholder="t('register.phone')"
              />
            </div>

            <div>
              <label for="experience" class="block text-sm font-medium text-gray-300 mb-2">
                {{ t('register.experience') }}
              </label>
              <select
                v-model="form.experience"
                id="experience"
                required
                class="w-full px-4 py-3 bg-dark-100 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 transition-all duration-200"
              >
                <option value="">{{ isRussian ? 'Выберите уровень' : 'Select level' }}</option>
                <option value="beginner">{{ isRussian ? 'Начинающий' : 'Beginner' }}</option>
                <option value="intermediate">{{ isRussian ? 'Средний' : 'Intermediate' }}</option>
                <option value="advanced">{{ isRussian ? 'Продвинутый' : 'Advanced' }}</option>
              </select>
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full btn-primary py-4 rounded-lg text-lg font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="!isSubmitting">{{ t('register.submit') }}</span>
              <span v-else class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ isRussian ? 'Отправка...' : 'Submitting...' }}
              </span>
            </button>
          </form>

          <!-- Success Message -->
          <div v-if="submitted" class="mt-6 p-4 bg-accent-500 bg-opacity-20 border border-accent-500 rounded-lg">
            <p class="text-accent-400 text-center">
              {{ isRussian ? 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.' : 'Application submitted successfully! We will contact you soon.' }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t, isRussian } = useI18n()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  experience: ''
})

const isSubmitting = ref(false)
const submitted = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  console.log('Form submitted:', form)
  
  isSubmitting.value = false
  submitted.value = true
  
  // Reset form after 3 seconds
  setTimeout(() => {
    Object.assign(form, { name: '', email: '', phone: '', experience: '' })
    submitted.value = false
  }, 3000)
}
</script>