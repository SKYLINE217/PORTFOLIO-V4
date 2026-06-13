<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { certifications } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <section id="certifications" class="certs section" ref="sectionRef">
    <div class="container">
      <div class="section-header reveal-target">
        <span class="section-label">Certifications</span>
        <h2 class="section-title">Credentials & recognition</h2>
      </div>

      <div class="certs-grid reveal-stagger">
        <article
          v-for="cert in certifications"
          :key="cert.id"
          class="cert-card reveal-target"
        >
          <div class="cert-icon">{{ cert.icon }}</div>
          <div class="cert-content">
            <h3 class="cert-title">{{ cert.title }}</h3>
            <p class="cert-issuer">{{ cert.issuer }}</p>
          </div>
          <span class="cert-date">{{ cert.date }}</span>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.certs {
  background: var(--color-deep-space);
}

.certs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--spacing-20);
}

.cert-card {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-20);
  padding: var(--spacing-32);
  background: var(--surface-base);
  border: 1px solid rgba(112, 112, 125, 0.1);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.cert-card:hover {
  border-color: rgba(82, 102, 235, 0.25);
  background: var(--surface-interactive);
}

.cert-icon {
  font-size: 28px;
  line-height: 1;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(82, 102, 235, 0.08);
  border-radius: var(--radius-md);
}

.cert-content {
  flex: 1;
  min-width: 0;
}

.cert-title {
  font-family: var(--font-display);
  font-size: var(--text-body);
  font-weight: var(--font-weight-medium);
  color: var(--color-starlight);
  line-height: 1.4;
  margin-bottom: var(--spacing-4);
}

.cert-issuer {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-lead);
}

.cert-date {
  font-family: var(--font-body);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-medium);
  color: var(--color-lead);
  white-space: nowrap;
  flex-shrink: 0;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .certs-grid {
    grid-template-columns: 1fr;
  }
}
</style>
