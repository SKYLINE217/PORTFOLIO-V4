<script setup>
import { ref } from 'vue'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})

const isExpanded = ref(false)

function toggleExpand() {
  isExpanded.value = !isExpanded.value
}
</script>

<template>
  <article
    class="project-card"
    :class="{ 'project-card--expanded': isExpanded }"
    @click="toggleExpand"
  >
    <div class="project-header">
      <div class="project-info">
        <h3 class="project-title">{{ project.title }}</h3>
        <p class="project-subtitle">{{ project.subtitle }}</p>
      </div>

      <div class="project-arrow">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>

    <div class="project-body" v-show="isExpanded">
      <p class="project-description">{{ project.description }}</p>

      <div class="project-stack">
        <span v-for="tech in project.stack" :key="tech" class="stack-tag">
          {{ tech }}
        </span>
      </div>

      <a
        :href="project.link"
        target="_blank"
        rel="noopener noreferrer"
        class="project-link"
        @click.stop
      >
        View on GitHub
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M4 10L10 4M10 4H5M10 4V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  border-bottom: 1px solid rgba(112, 112, 125, 0.2);
  padding: var(--spacing-32) 0;
  cursor: pointer;
  transition: background-color var(--transition-fast);
  position: relative;
}

.project-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 0;
  background: var(--color-mercury-blue);
  transition: width var(--transition-fast);
}

.project-card:hover {
  background: rgba(39, 39, 53, 0.4);
  padding-left: var(--spacing-24);
}

.project-card:hover::before {
  width: 3px;
}

.project-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-24);
}

.project-info {
  flex: 1;
}

.project-title {
  font-family: var(--font-display);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-starlight);
  margin-bottom: var(--spacing-4);
  line-height: 1.3;
}

.project-subtitle {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-lead);
}

.project-arrow {
  color: var(--color-lead);
  transition: transform var(--transition-fast), color var(--transition-fast);
  flex-shrink: 0;
}

.project-card--expanded .project-arrow {
  transform: rotate(180deg);
  color: var(--color-mercury-blue);
}

/* Expanded body */
.project-body {
  padding-top: var(--spacing-24);
}

.project-description {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  line-height: 1.7;
  color: var(--color-silver);
  max-width: 640px;
  margin-bottom: var(--spacing-20);
}

.project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-8);
  margin-bottom: var(--spacing-20);
}

.stack-tag {
  font-family: var(--font-body);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-medium);
  color: var(--color-mercury-blue);
  background: rgba(82, 102, 235, 0.08);
  padding: var(--spacing-4) var(--spacing-12);
  border-radius: var(--radius-pill);
  border: 1px solid rgba(82, 102, 235, 0.15);
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-starlight);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.project-link:hover {
  color: var(--color-mercury-blue);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .project-title {
    font-size: var(--text-subheading);
  }

  .project-card:hover {
    padding-left: var(--spacing-16);
  }
}
</style>
