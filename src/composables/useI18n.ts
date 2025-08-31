import { ref, computed } from 'vue'

type Language = 'ru' | 'en'

const currentLanguage = ref<Language>('ru')

interface Translations {
  [key: string]: {
    ru: string
    en: string
  }
}

const translations: Translations = {
  // Navigation
  'nav.home': {
    ru: 'Главная',
    en: 'Home'
  },
  'nav.about': {
    ru: 'О нас',
    en: 'About'
  },
  'nav.course': {
    ru: 'Курс',
    en: 'Course'
  },
  'nav.contact': {
    ru: 'Контакты',
    en: 'Contact'
  },
  
  // Hero Section
  'hero.title': {
    ru: 'Освойте ИИ и начните зарабатывать',
    en: 'Master AI and Start Earning'
  },
  'hero.subtitle': {
    ru: 'Комплексный 2-месячный курс по искусственному интеллекту для бизнеса',
    en: 'Comprehensive 2-month AI course for business'
  },
  'hero.cta': {
    ru: 'Записаться на курс',
    en: 'Enroll Now'
  },
  
  // About Section
  'about.title': {
    ru: 'О BedrockAI',
    en: 'About BedrockAI'
  },
  'about.description': {
    ru: 'Мы - компания, разрабатывающая решения на основе ИИ и интегрирующая их в бизнес (B2B), а также предлагающая онлайн-образование в области искусственного интеллекта.',
    en: 'We are a company developing AI-driven solutions and integrating them into businesses (B2B), as well as offering online education in the field of AI.'
  },
  
  // Course Section
  'course.title': {
    ru: 'Что вы изучите',
    en: 'What You\'ll Learn'
  },
  'course.websites': {
    ru: 'Создание сайтов с помощью ИИ',
    en: 'Creating websites with AI'
  },
  'course.media': {
    ru: 'Создание видео, изображений и дизайна с помощью ИИ',
    en: 'Creating videos, images, and designs with AI'
  },
  'course.social': {
    ru: 'ИИ-решения для социальных сетей',
    en: 'AI solutions for social media'
  },
  'course.automation': {
    ru: 'Автоматизация бизнес-процессов с помощью ИИ',
    en: 'Business process automation with AI'
  },
  'course.more': {
    ru: 'И многое другое',
    en: 'And more'
  },
  'course.duration': {
    ru: 'Продолжительность курса: 2 месяца',
    en: 'Course duration: 2 months'
  },
  'course.price': {
    ru: 'Цена: 50 USDT',
    en: 'Price: 50 USDT'
  },
  'course.language': {
    ru: 'Язык: Русский',
    en: 'Language: Russian'
  },
  
  // FAQ Section
  'faq.title': {
    ru: 'Часто задаваемые вопросы',
    en: 'Frequently Asked Questions'
  },
  'faq.question1': {
    ru: 'Вопрос 1',
    en: 'Question 1'
  },
  'faq.answer1': {
    ru: 'Ответ 1',
    en: 'Answer 1'
  },
  'faq.question2': {
    ru: 'Вопрос 2',
    en: 'Question 2'
  },
  'faq.answer2': {
    ru: 'Ответ 2',
    en: 'Answer 2'
  },
  'faq.question3': {
    ru: 'Вопрос 3',
    en: 'Question 3'
  },
  'faq.answer3': {
    ru: 'Ответ 3',
    en: 'Answer 3'
  },
  
  // Promo Section
  'promo.title': {
    ru: 'Результат после курса',
    en: 'Course Outcome'
  },
  'promo.description': {
    ru: 'По завершении вы получите сертификат, и у вас будут все навыки, чтобы начать зарабатывать от $2000 уже в первый месяц.',
    en: 'Upon completion, you will receive a certificate, and you will have all the skills to start earning from $2000 in your very first month.'
  },
  
  // Registration
  'register.title': {
    ru: 'Регистрация на курс',
    en: 'Course Registration'
  },
  'register.name': {
    ru: 'Полное имя',
    en: 'Full Name'
  },
  'register.email': {
    ru: 'Email',
    en: 'Email'
  },
  'register.phone': {
    ru: 'Телефон',
    en: 'Phone'
  },
  'register.experience': {
    ru: 'Опыт работы с ИИ',
    en: 'AI Experience'
  },
  'register.submit': {
    ru: 'Записаться на курс',
    en: 'Enroll Now'
  },
  'register.back': {
    ru: 'Назад',
    en: 'Back'
  },
  
  // Footer
  'footer.legal': {
    ru: 'Правовая информация и FAQ',
    en: 'Legal Information & FAQ'
  },
  'footer.close': {
    ru: 'Закрыть',
    en: 'Close'
  },
  
  // Legal/FAQ
  'legal.title': {
    ru: 'Правовая информация и FAQ',
    en: 'Legal Information & FAQ'
  },
  'legal.faq.title': {
    ru: 'Часто задаваемые вопросы',
    en: 'Frequently Asked Questions'
  },
  'legal.faq.q1': {
    ru: 'Нужны ли предварительные знания?',
    en: 'Do I need prior knowledge?'
  },
  'legal.faq.a1': {
    ru: 'Нет, курс подходит для начинающих. Мы начинаем с основ.',
    en: 'No, the course is suitable for beginners. We start with the basics.'
  },
  'legal.faq.q2': {
    ru: 'Как проходит обучение?',
    en: 'How does the training work?'
  },
  'legal.faq.a2': {
    ru: 'Онлайн-лекции, практические задания и персональная поддержка.',
    en: 'Online lectures, practical assignments and personal support.'
  },
  'legal.terms.title': {
    ru: 'Условия использования',
    en: 'Terms of Service'
  },
  'legal.terms.content': {
    ru: 'Регистрируясь на курс, вы соглашаетесь с нашими условиями обслуживания и политикой конфиденциальности.',
    en: 'By registering for the course, you agree to our terms of service and privacy policy.'
  }
}

export function useI18n() {
  const setLanguage = (lang: Language) => {
    currentLanguage.value = lang
  }

  const t = (key: string): string => {
    const translation = translations[key]
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`)
      return key
    }
    return translation[currentLanguage.value] || translation.en || key
  }

  const isRussian = computed(() => currentLanguage.value === 'ru')
  const isEnglish = computed(() => currentLanguage.value === 'en')

  return {
    currentLanguage: computed(() => currentLanguage.value),
    setLanguage,
    t,
    isRussian,
    isEnglish
  }
}