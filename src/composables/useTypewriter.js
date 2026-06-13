import { ref, onMounted, onUnmounted } from 'vue'

export function useTypewriter(strings, options = {}) {
  const {
    typeSpeed = 80,
    deleteSpeed = 40,
    pauseDuration = 2000
  } = options

  const displayText = ref('')
  const currentIndex = ref(0)
  let timeout = null
  let isDeleting = false

  function tick() {
    const current = strings[currentIndex.value]

    if (!isDeleting) {
      displayText.value = current.substring(0, displayText.value.length + 1)

      if (displayText.value === current) {
        timeout = setTimeout(() => {
          isDeleting = true
          tick()
        }, pauseDuration)
        return
      }
    } else {
      displayText.value = current.substring(0, displayText.value.length - 1)

      if (displayText.value === '') {
        isDeleting = false
        currentIndex.value = (currentIndex.value + 1) % strings.length
      }
    }

    timeout = setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed)
  }

  onMounted(() => {
    timeout = setTimeout(tick, 500)
  })

  onUnmounted(() => {
    if (timeout) clearTimeout(timeout)
  })

  return { displayText }
}
