<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/portfolio'

const sectionRef = ref(null)
useScrollReveal(sectionRef)
</script>

<template>
  <section id="projects" class="projects section" ref="sectionRef">
    <div class="container">
      <div class="section-header reveal-target">
        <span class="section-label">Projects</span>
        <h2 class="section-title">Selected work</h2>
      </div>

      <div class="projects-list reveal-stagger">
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
  background: var(--color-deep-space);
}

.projects-list {
  display: flex;
  flex-direction: column;
}
</style>
