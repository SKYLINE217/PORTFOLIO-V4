<script setup>
const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <a
    :href="project.link"
    target="_blank"
    rel="noopener noreferrer"
    class="project-card"
  >
    <div class="card-inner">
      <div class="card-number">{{ String(projects.indexOf(project) + 1).padStart(2, '0') }}</div>

      <h3 class="card-title">{{ project.title }}</h3>
      <p class="card-subtitle">{{ project.subtitle }}</p>

      <div class="card-stack">
        <span v-for="tech in project.stack" :key="tech" class="stack-item">
          {{ tech }}
        </span>
      </div>

      <div class="card-arrow">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>
  </a>
</template>

<script>
import { projects } from '../data/portfolio'
export default { data() { return { projects } } }
</script>

<style scoped>
.project-card {
  display: block;
  background: var(--color-ink-black);
  padding: var(--spacing-40);
  text-decoration: none;
  color: var(--color-paper-white);
  transition: background-color var(--transition-base);
  min-height: 320px;
  display: flex;
}

.project-card:hover {
  background: var(--color-carbon);
  opacity: 1;
}

.card-inner {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
}

.card-number {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash);
  margin-bottom: var(--spacing-48);
  letter-spacing: 0.05em;
}

.card-title {
  font-family: var(--font-primary);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-light);
  line-height: var(--leading-heading-sm);
  color: var(--color-paper-white);
  margin-bottom: var(--spacing-8);
}

.card-subtitle {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-smoke);
  margin-bottom: var(--spacing-32);
  line-height: 1.5;
}

.card-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-8);
  margin-bottom: var(--spacing-24);
}

.stack-item {
  font-family: var(--font-primary);
  font-size: var(--text-label);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: var(--spacing-4) var(--spacing-12);
  border-radius: var(--radius-pill);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.card-arrow {
  color: var(--color-ash);
  align-self: flex-end;
  transition: color var(--transition-fast), transform var(--transition-fast);
}

.project-card:hover .card-arrow {
  color: var(--color-paper-white);
  transform: translate(4px, -4px);
}

@media (max-width: 768px) {
  .project-card {
    padding: var(--spacing-28);
    min-height: 240px;
  }

  .card-title {
    font-size: var(--text-subheading);
  }
}
</style>
