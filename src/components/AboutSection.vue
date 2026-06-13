<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { skills } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <section id="about" class="about section" ref="sectionRef">
    <div class="container">
      <div class="section-header reveal-target">
        <span class="section-label">About</span>
        <h2 class="section-title">Securing the digital frontier,<br />one byte at a time.</h2>
      </div>

      <div class="about-grid">
        <div class="about-bio reveal-target">
          <p class="bio-text">
            I'm Sumit Kumar Khadanga — a cybersecurity engineering student at
            <strong>NIIT University</strong> (BT22GCS213) with a deep focus on
            <strong>memory forensics</strong>, <strong>malware analysis</strong>,
            and <strong>automated security tooling</strong>.
          </p>
          <p class="bio-text">
            I build tools that analyze volatile memory, decode obfuscated payloads,
            and detect anomalies in complex systems. My work bridges the gap between
            security research and practical, deployable software.
          </p>
          <p class="bio-text">
            When I'm not reverse-engineering malware or competing in CTFs,
            I'm exploring blockchain security and building full-stack
            applications with a focus on defensive architecture.
          </p>
        </div>

        <div class="about-skills reveal-target">
          <div v-for="(items, category) in skills" :key="category" class="skill-group">
            <h3 class="skill-category">{{ category }}</h3>
            <div class="skill-chips">
              <span v-for="item in items" :key="item" class="skill-chip">
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--surface-base);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-72);
  align-items: start;
}

.bio-text {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  line-height: 1.8;
  color: var(--color-silver);
  margin-bottom: var(--spacing-24);
}

.bio-text strong {
  color: var(--color-starlight);
  font-weight: var(--font-weight-medium);
}

.bio-text:last-child {
  margin-bottom: 0;
}

/* Skills */
.skill-group {
  margin-bottom: var(--spacing-32);
}

.skill-group:last-child {
  margin-bottom: 0;
}

.skill-category {
  font-family: var(--font-body);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-medium);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-lead);
  margin-bottom: var(--spacing-12);
}

.skill-chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-8);
}

.skill-chip {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-starlight);
  background: var(--surface-interactive);
  padding: var(--spacing-8) var(--spacing-16);
  border-radius: var(--radius-pill);
  border: 1px solid rgba(112, 112, 125, 0.1);
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.skill-chip:hover {
  border-color: var(--color-mercury-blue);
  background: rgba(82, 102, 235, 0.08);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-56);
  }
}
</style>
