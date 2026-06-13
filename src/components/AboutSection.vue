<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { skills } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <section id="about" class="section-light" ref="sectionRef">
    <div class="container">
      <div class="about-layout">
        <div class="about-left reveal-target">
          <span class="section-label">About</span>
          <h2 class="about-headline">
            Building tools that<br />
            analyze, decode,<br />
            and defend.
          </h2>
        </div>

        <div class="about-right">
          <div class="about-bio reveal-target">
            <p>
              I'm Sumit Kumar Khadanga, a cybersecurity engineering student at
              NIIT University with a deep focus on memory forensics, malware
              analysis, and automated security tooling.
            </p>
            <p>
              I build tools that analyze volatile memory, decode obfuscated
              payloads, and detect anomalies in complex systems. My work bridges
              the gap between security research and practical, deployable software.
            </p>
            <p>
              When I'm not reverse-engineering malware or competing in CTFs,
              I'm exploring blockchain security and building full-stack
              applications with a focus on defensive architecture.
            </p>
          </div>

          <div class="about-skills reveal-target">
            <div v-for="(items, category) in skills" :key="category" class="skill-group">
              <h3 class="skill-category">{{ category }}</h3>
              <div class="skill-list">
                <span v-for="(item, i) in items" :key="item">
                  {{ item }}<span v-if="i < items.length - 1" class="skill-sep">,</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-80);
  align-items: start;
}

.about-headline {
  font-family: var(--font-primary);
  font-size: var(--text-heading-lg);
  font-weight: var(--font-weight-light);
  line-height: var(--leading-heading-lg);
  color: var(--color-ink-black);
}

.about-bio p {
  font-size: var(--text-body-lg);
  font-weight: var(--font-weight-regular);
  line-height: 1.58;
  color: var(--color-carbon);
  margin-bottom: var(--spacing-28);
}

.about-bio p:last-child {
  margin-bottom: var(--spacing-64);
}

/* Skills — minimal comma-separated */
.skill-group {
  margin-bottom: var(--spacing-28);
}

.skill-category {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-ash);
  margin-bottom: var(--spacing-12);
}

.skill-list {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-carbon);
  line-height: 1.6;
}

.skill-sep {
  color: var(--color-ash);
  margin-right: 4px;
}

@media (max-width: 768px) {
  .about-layout {
    grid-template-columns: 1fr;
    gap: var(--spacing-48);
  }

  .about-headline {
    font-size: clamp(32px, 7vw, 54px);
  }
}
</style>
