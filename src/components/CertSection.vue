<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { certifications } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <!-- Dark immersive frame for credentials -->
  <section id="certifications" class="section-dark" ref="sectionRef">
    <div class="container">
      <div class="certs-header reveal-target">
        <span class="section-label">Credentials</span>
        <h2 class="certs-headline">Recognition</h2>
      </div>

      <div class="certs-list reveal-stagger">
        <article
          v-for="(cert, index) in certifications"
          :key="cert.id"
          class="cert-entry reveal-target"
        >
          <span class="cert-number">{{ String(index + 1).padStart(2, '0') }}</span>
          <div class="cert-info">
            <h3 class="cert-title">{{ cert.title }}</h3>
            <p class="cert-issuer">{{ cert.issuer }} · {{ cert.date }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.certs-header {
  margin-bottom: var(--spacing-64);
}

.certs-headline {
  font-family: var(--font-primary);
  font-size: var(--text-display);
  font-weight: var(--font-weight-light);
  line-height: var(--leading-display);
  color: var(--color-paper-white);
}

.certs-list {
  display: flex;
  flex-direction: column;
}

.cert-entry {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-32);
  padding: var(--spacing-32) 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.cert-entry:first-child {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.cert-number {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash);
  flex-shrink: 0;
  width: 32px;
}

.cert-title {
  font-family: var(--font-primary);
  font-size: var(--text-subheading);
  font-weight: var(--font-weight-light);
  color: var(--color-paper-white);
  line-height: 1.3;
  margin-bottom: var(--spacing-4);
}

.cert-issuer {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash);
}

@media (max-width: 768px) {
  .certs-headline {
    font-size: clamp(36px, 7vw, 54px);
  }

  .cert-entry {
    gap: var(--spacing-20);
  }

  .cert-title {
    font-size: var(--text-body-lg);
  }
}
</style>
