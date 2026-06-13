import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal(elementRef, options = {}) {
  const {
    threshold = 0.15,
    rootMargin = '0px 0px -60px 0px',
    once = true
  } = options

  let observer = null

  onMounted(() => {
    if (!elementRef.value) return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            if (once) observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    // Support single element or multiple children
    const el = elementRef.value.$el || elementRef.value
    if (el.classList.contains('reveal-target')) {
      observer.observe(el)
    }
    el.querySelectorAll('.reveal-target').forEach((child) => {
      observer.observe(child)
    })
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })
}
