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

const socialIcons = {
  github: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>`,
}
</script>

<template>
  <section id="contact" class="contact section" ref="sectionRef">
    <div class="container">
      <div class="contact-layout">
        <div class="contact-info reveal-target">
          <span class="section-label">Contact</span>
          <h2 class="section-title">Let's build<br />something secure.</h2>
          <p class="contact-description">
            Open to internships, research collaborations, and security
            engineering opportunities. Drop me a message or connect
            on social platforms.
          </p>

          <div class="social-links">
            <a
              v-for="link in socialLinks"
              :key="link.name"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link"
              :aria-label="link.name"
            >
              <span class="social-icon" v-html="socialIcons[link.icon]"></span>
              <span class="social-label">{{ link.name }}</span>
            </a>
          </div>
        </div>

        <div class="contact-form-wrapper reveal-target">
          <form class="contact-form" @submit.prevent="handleSubmit" v-if="status !== 'success'">
            <div class="form-group">
              <label for="contact-name" class="form-label">Name</label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                class="form-input"
                placeholder="Your name"
                required
              />
            </div>

            <div class="form-group">
              <label for="contact-email" class="form-label">Email</label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                class="form-input"
                placeholder="your@email.com"
                required
              />
            </div>

            <div class="form-group">
              <label for="contact-message" class="form-label">Message</label>
              <textarea
                id="contact-message"
                v-model="form.message"
                class="form-input form-textarea"
                placeholder="Tell me about your project or opportunity..."
                rows="5"
                required
                maxlength="2000"
              ></textarea>
            </div>

            <div v-if="status === 'error'" class="form-error">
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              class="form-submit"
              :disabled="status === 'loading'"
            >
              <span v-if="status === 'loading'">Sending...</span>
              <span v-else>Send Message</span>
              <svg v-if="status !== 'loading'" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </form>

          <!-- Success state -->
          <div v-else class="form-success">
            <div class="success-icon">✓</div>
            <h3 class="success-title">Message sent!</h3>
            <p class="success-text">Thanks for reaching out. I'll get back to you soon.</p>
            <button class="form-reset" @click="reset">Send another</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: var(--surface-base);
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-80);
  align-items: start;
}

.contact-description {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  line-height: 1.7;
  color: var(--color-silver);
  margin-top: var(--spacing-24);
  margin-bottom: var(--spacing-40);
}

/* Social links */
.social-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-12);
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-silver);
  text-decoration: none;
  padding: var(--spacing-12) var(--spacing-16);
  border-radius: var(--radius-md);
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.social-link:hover {
  color: var(--color-starlight);
  background: var(--surface-interactive);
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-lead);
  transition: color var(--transition-fast);
}

.social-link:hover .social-icon {
  color: var(--color-mercury-blue);
}

/* Form */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
}

.form-label {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-silver);
}

.form-input {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-starlight);
  background: var(--color-deep-space);
  border: 1px solid rgba(112, 112, 125, 0.2);
  padding: var(--spacing-16) var(--spacing-20);
  border-radius: var(--radius-md);
  outline: none;
  transition: border-color var(--transition-fast);
}

.form-input::placeholder {
  color: var(--color-lead);
}

.form-input:focus {
  border-color: var(--color-mercury-blue);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.form-error {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  color: #ef4444;
  padding: var(--spacing-12) var(--spacing-16);
  background: rgba(239, 68, 68, 0.08);
  border-radius: var(--radius-sm);
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.form-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-8);
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-medium);
  color: var(--color-pure-white);
  background: var(--color-mercury-blue);
  padding: var(--spacing-16) var(--spacing-32);
  border-radius: var(--radius-pill);
  border: none;
  cursor: pointer;
  transition: background-color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
  align-self: flex-start;
}

.form-submit:hover:not(:disabled) {
  background: var(--color-mercury-blue-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(82, 102, 235, 0.3);
}

.form-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Success */
.form-success {
  text-align: center;
  padding: var(--spacing-56) var(--spacing-32);
  background: var(--color-deep-space);
  border: 1px solid rgba(112, 112, 125, 0.1);
  border-radius: var(--radius-md);
}

.success-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(74, 222, 128, 0.1);
  color: #4ade80;
  border-radius: 50%;
  font-size: 24px;
  font-weight: var(--font-weight-semibold);
  margin: 0 auto var(--spacing-20);
}

.success-title {
  font-family: var(--font-display);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-starlight);
  margin-bottom: var(--spacing-8);
}

.success-text {
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--color-silver);
  margin-bottom: var(--spacing-24);
}

.form-reset {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-mercury-blue);
  background: none;
  border: none;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .contact-layout {
    grid-template-columns: 1fr;
    gap: var(--spacing-56);
  }
}
</style>
