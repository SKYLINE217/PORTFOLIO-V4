<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/portfolio'
import workBg from '../assets/images/work-bg.png'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <!-- Dark immersive frame for projects -->
  <section id="projects" class="section-dark projects" ref="sectionRef">
    <!-- Atmospheric background -->
    <div class="projects-atmosphere" :style="{ backgroundImage: `url(${workBg})` }"></div>

    <div class="container projects-content">
      <div class="section-header reveal-target">
        <span class="section-label">Selected Work</span>
        <h2 class="section-title">Projects</h2>
      </div>

      <div class="projects-grid reveal-stagger">
        <ProjectCard
          v-for="project in projects"
          :key="project.id"
          :project="project"
          class="reveal-target"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  position: relative;
  overflow: hidden;
}

.projects-atmosphere {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.15;
  pointer-events: none;
}

.projects-content {
  position: relative;
  z-index: 2;
}

.section-header {
  margin-bottom: var(--spacing-80);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1px;
  background: rgba(255, 255, 255, 0.08);
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
