<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { experience } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <!-- White editorial section -->
  <section id="experience" class="section-light" ref="sectionRef">
    <div class="container">
      <div class="exp-layout">
        <div class="exp-left reveal-target">
          <span class="section-label">Experience</span>
          <h2 class="exp-headline">Where I've<br />worked</h2>
        </div>

        <div class="exp-right reveal-stagger">
          <article
            v-for="exp in experience"
            :key="exp.id"
            class="exp-entry reveal-target"
          >
            <div class="exp-meta">
              <span class="exp-period">{{ exp.period }}</span>
            </div>

            <div class="exp-content">
              <h3 class="exp-role">{{ exp.role }}</h3>
              <p class="exp-company">{{ exp.company }}</p>
              <p class="exp-description">{{ exp.description }}</p>

              <ul class="exp-highlights">
                <li v-for="(highlight, i) in exp.highlights" :key="i">
                  {{ highlight }}
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.exp-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-80);
  align-items: start;
}

.exp-headline {
  font-family: var(--font-primary);
  font-size: var(--text-heading-lg);
  font-weight: var(--font-weight-light);
  line-height: var(--leading-heading-lg);
  color: var(--color-ink-black);
}

.exp-entry {
  padding-bottom: var(--spacing-48);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  margin-bottom: var(--spacing-48);
}

.exp-entry:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.exp-meta {
  margin-bottom: var(--spacing-20);
}

.exp-period {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.exp-role {
  font-family: var(--font-primary);
  font-size: var(--text-subheading);
  font-weight: var(--font-weight-light);
  color: var(--color-ink-black);
  line-height: 1.3;
  margin-bottom: var(--spacing-4);
}

.exp-company {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash);
  margin-bottom: var(--spacing-20);
}

.exp-description {
  font-family: var(--font-primary);
  font-size: var(--text-body-lg);
  font-weight: var(--font-weight-regular);
  line-height: 1.58;
  color: var(--color-carbon);
  margin-bottom: var(--spacing-24);
}

.exp-highlights {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.exp-highlights li {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  line-height: 1.5;
  color: var(--color-ash);
  padding-left: var(--spacing-20);
  position: relative;
}

.exp-highlights li::before {
  content: '—';
  position: absolute;
  left: 0;
  color: var(--color-smoke);
}

@media (max-width: 768px) {
  .exp-layout {
    grid-template-columns: 1fr;
    gap: var(--spacing-48);
  }

  .exp-headline {
    font-size: clamp(32px, 7vw, 54px);
  }
}
</style>
