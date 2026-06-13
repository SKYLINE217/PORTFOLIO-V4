import { ref } from 'vue'

export function useContactForm() {
  const status = ref('idle') // idle | loading | success | error
  const errorMessage = ref('')

  async function submit(payload) {
    status.value = 'loading'
    try {
      const apiUrl = import.meta.env.VITE_CONTACT_API_URL || '/api/contact'
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Unknown error')

      status.value = 'success'
    } catch (err) {
      status.value = 'error'
      errorMessage.value = err.message
    }
  }

  function reset() {
    status.value = 'idle'
    errorMessage.value = ''
  }

  return { status, errorMessage, submit, reset }
}
