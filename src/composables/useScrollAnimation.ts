import { onMounted, onUnmounted } from 'vue'

export function useScrollAnimation() {
  let observer: IntersectionObserver | null = null

  const initScrollAnimation = () => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            // Special handling for course blocks
            if (entry.target.classList.contains('course-block')) {
              entry.target.style.opacity = '1'
              entry.target.style.transform = 'translateY(0)'
            }
          }
        })
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    )

    // Observe all elements with animate-on-scroll class
    const elements = document.querySelectorAll('.animate-on-scroll')
    elements.forEach((el) => observer?.observe(el))
  }

  onMounted(() => {
    setTimeout(initScrollAnimation, 100)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return {
    initScrollAnimation
  }
}