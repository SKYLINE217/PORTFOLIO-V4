<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useContactForm } from '../composables/useContactForm'
import { socialLinks } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)

const { status, errorMessage, submit, reset } = useContactForm()

const form = ref({
  name: '',
  email: '',
  message: '',
})

async function handleSubmit() {
  if (!form.value.name || !form.value.email || !form.value.message) return
  await submit(form.value)
  if (status.value === 'success') {
    form.value = { name: '', email: '', message: '' }
  }
}
</script>

<template>
  <section id="contact" class="section-light" ref="sectionRef">
    <div class="container">
      <div class="contact-layout">
        <div class="contact-info reveal-target">
          <span class="section-label">Contact</span>
          <h2 class="contact-headline">Let's build<br />something.</h2>
          <p class="contact-description">
            Open to internships, research collaborations, and security
            engineering opportunities.
          </p>

          <div class="social-links">
            <a
              v-for="link in socialLinks"
              :key="link.name"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link"
            >
              {{ link.name }}
            </a>
          </div>
        </div>

        <div class="contact-form-wrapper reveal-target">
          <form class="contact-form" @submit.prevent="handleSubmit" v-if="status !== 'success'">
            <div class="form-group">
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                class="form-input"
                placeholder="Name"
                required
              />
            </div>

            <div class="form-group">
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                class="form-input"
                placeholder="Email"
                required
              />
            </div>

            <div class="form-group">
              <textarea
                id="contact-message"
                v-model="form.message"
                class="form-input form-textarea"
                placeholder="Message"
                rows="4"
                required
                maxlength="2000"
              ></textarea>
            </div>

            <div v-if="status === 'error'" class="form-error">
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              class="btn-pill"
              :disabled="status === 'loading'"
            >
              <span v-if="status === 'loading'">Sending...</span>
              <span v-else>Send Message</span>
            </button>
          </form>

          <!-- Success state -->
          <div v-else class="form-success">
            <h3 class="success-title">Message sent</h3>
            <p class="success-text">Thanks for reaching out. I'll get back to you soon.</p>
            <button class="btn-pill btn-pill--ghost" @click="reset">Send another</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-80);
  align-items: start;
}

.contact-headline {
  font-family: var(--font-primary);
  font-size: var(--text-heading-lg);
  font-weight: var(--font-weight-light);
  line-height: var(--leading-heading-lg);
  color: var(--color-ink-black);
  margin-bottom: var(--spacing-24);
}

.contact-description {
  font-family: var(--font-primary);
  font-size: var(--text-body-lg);
  font-weight: var(--font-weight-regular);
  line-height: 1.58;
  color: var(--color-carbon);
  margin-bottom: var(--spacing-48);
}

/* Social links — ghost text */
.social-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
}

.social-link {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-ink-black);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  text-decoration: none;
  transition: opacity var(--transition-fast);
  align-self: flex-start;
}

.social-link:hover {
  opacity: 0.5;
}

/* Form — sharp borders, zero radius */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-input {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-ink-black);
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--color-ash);
  padding: var(--spacing-12) 0;
  border-radius: var(--radius-none);
  outline: none;
  transition: border-color var(--transition-fast);
}

.form-input::placeholder {
  color: var(--color-ash);
  font-weight: var(--font-weight-light);
}

.form-input:focus {
  border-bottom-color: var(--color-ink-black);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.form-error {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  color: #d32f2f;
  margin-bottom: var(--spacing-16);
}

/* Success state */
.form-success {
  padding: var(--spacing-40) 0;
}

.success-title {
  font-family: var(--font-primary);
  font-size: var(--text-subheading);
  font-weight: var(--font-weight-light);
  color: var(--color-ink-black);
  margin-bottom: var(--spacing-12);
}

.success-text {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  color: var(--color-carbon);
  margin-bottom: var(--spacing-32);
}

@media (max-width: 768px) {
  .contact-layout {
    grid-template-columns: 1fr;
    gap: var(--spacing-64);
  }

  .contact-headline {
    font-size: clamp(40px, 10vw, 64px);
  }
}
</style>
