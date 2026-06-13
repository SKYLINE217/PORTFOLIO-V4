<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { experience } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <section id="experience" class="experience section" ref="sectionRef">
    <div class="container">
      <div class="section-header reveal-target">
        <span class="section-label">Experience</span>
        <h2 class="section-title">Where I've worked</h2>
      </div>

      <div class="timeline reveal-stagger">
        <article
          v-for="exp in experience"
          :key="exp.id"
          class="timeline-entry reveal-target"
        >
          <div class="timeline-marker">
            <div class="marker-dot"></div>
            <div class="marker-line"></div>
          </div>

          <div class="timeline-content">
            <div class="timeline-header">
              <div>
                <h3 class="timeline-role">{{ exp.role }}</h3>
                <p class="timeline-company">{{ exp.company }}</p>
              </div>
              <span class="timeline-period">{{ exp.period }}</span>
            </div>

            <p class="timeline-description">{{ exp.description }}</p>

            <ul class="timeline-highlights">
              <li v-for="(highlight, i) in exp.highlights" :key="i">
                <span class="highlight-bullet">→</span>
                {{ highlight }}
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  background: var(--surface-base);
}

.timeline {
  position: relative;
}

.timeline-entry {
  display: flex;
  gap: var(--spacing-32);
  padding-bottom: var(--spacing-56);
}

.timeline-entry:last-child {
  padding-bottom: 0;
}

/* Marker */
.timeline-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  padding-top: 6px;
}

.marker-dot {
  width: 12px;
  height: 12px;
  background: var(--color-mercury-blue);
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(82, 102, 235, 0.15);
  flex-shrink: 0;
}

.marker-line {
  width: 1px;
  flex: 1;
  background: linear-gradient(180deg, var(--color-lead), transparent);
  margin-top: var(--spacing-8);
}

/* Content */
.timeline-content {
  flex: 1;
}

.timeline-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-16);
  margin-bottom: var(--spacing-16);
  flex-wrap: wrap;
}

.timeline-role {
  font-family: var(--font-display);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-starlight);
  line-height: 1.3;
}

.timeline-company {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-mercury-blue);
  margin-top: var(--spacing-4);
}

.timeline-period {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-lead);
  white-space: nowrap;
}

.timeline-description {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  line-height: 1.7;
  color: var(--color-silver);
  margin-bottom: var(--spacing-20);
}

.timeline-highlights {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.timeline-highlights li {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  line-height: 1.6;
  color: var(--color-silver);
  display: flex;
  gap: var(--spacing-12);
}

.highlight-bullet {
  color: var(--color-mercury-blue);
  flex-shrink: 0;
  font-weight: var(--font-weight-medium);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .timeline-header {
    flex-direction: column;
  }

  .timeline-entry {
    gap: var(--spacing-20);
  }
}
</style>
