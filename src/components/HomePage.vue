<script setup>
import HeroSection from './HeroSection.vue'
import AboutSection from './AboutSection.vue'
import ProjectsSection from './ProjectsSection.vue'
import ExperienceSection from './ExperienceSection.vue'
import CertSection from './CertSection.vue'
import ContactSection from './ContactSection.vue'
import FooterBar from './FooterBar.vue'
</script>

<template>
  <main>
    <HeroSection />
    <AboutSection />
    <ProjectsSection />
    <ExperienceSection />
    <CertSection />
    <ContactSection />
    <FooterBar />
  </main>
</template>

<style scoped>
main {
  flex: 1;
}
</style>
