<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isDarkSurface = ref(true) // starts on dark hero
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'WORK', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 60

  // Detect if we're over a dark or light section
  const heroEl = document.querySelector('#hero')
  if (heroEl) {
    const heroBottom = heroEl.getBoundingClientRect().bottom
    isDarkSurface.value = heroBottom > 80
  }
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

function scrollToSection(href) {
  closeMobileMenu()
  const el = document.querySelector(href)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    id="navbar"
    class="nav-entrance"
    :class="{
      'nav--scrolled': isScrolled,
      'nav--dark': isDarkSurface && !isScrolled,
      'nav--light': !isDarkSurface || isScrolled
    }"
  >
    <nav class="nav-inner container">
      <a href="#" class="nav-logo" @click.prevent="scrollToSection('#hero')">
        sumit khadanga
      </a>

      <ul class="nav-links" :class="{ 'nav-links--open': isMobileMenuOpen }">
        <li v-for="link in navLinks" :key="link.label">
          <a
            :href="link.href"
            class="nav-link"
            @click.prevent="scrollToSection(link.href)"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <button
        class="mobile-toggle"
        :class="{ 'mobile-toggle--open': isMobileMenuOpen }"
        @click="toggleMobileMenu"
        aria-label="Toggle navigation menu"
      >
        <span></span>
        <span></span>
      </button>
    </nav>

    <!-- Mobile overlay -->
    <div
      v-if="isMobileMenuOpen"
      class="mobile-overlay"
      @click="closeMobileMenu"
    ></div>
  </header>
</template>

<style scoped>
header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: var(--spacing-24) 0;
  transition: background-color var(--transition-base), color var(--transition-base);
}

/* Dark surface — white text, transparent bg */
header.nav--dark {
  color: var(--color-paper-white);
}

/* Light surface — black text */
header.nav--light {
  color: var(--color-carbon);
}

header.nav--scrolled {
  background-color: var(--color-paper-white);
  color: var(--color-carbon);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo — editorial text, no mark */
.nav-logo {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  text-decoration: none;
  color: inherit;
  letter-spacing: 0.02em;
}

.nav-logo:hover {
  opacity: 0.6;
}

/* Nav Links — ghost style */
.nav-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
}

.nav-link {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: inherit;
  padding: var(--spacing-8) var(--spacing-16);
  text-decoration: none;
  letter-spacing: 0.04em;
  transition: opacity var(--transition-fast);
}

.nav-link:hover {
  opacity: 0.5;
}

/* Mobile Toggle — two lines */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 6px;
  padding: var(--spacing-8);
  cursor: pointer;
  z-index: 1001;
}

.mobile-toggle span {
  display: block;
  width: 24px;
  height: 1px;
  background: currentColor;
  transition: transform var(--transition-base), opacity var(--transition-fast);
}

.mobile-toggle--open span:nth-child(1) {
  transform: rotate(45deg) translate(2px, 4px);
}

.mobile-toggle--open span:nth-child(2) {
  transform: rotate(-45deg) translate(2px, -4px);
}

.mobile-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 999;
}

@media (max-width: 768px) {
  .mobile-toggle {
    display: flex;
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100vh;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--color-paper-white);
    transition: right var(--transition-base);
    z-index: 1000;
    gap: var(--spacing-12);
  }

  .nav-links--open {
    right: 0;
  }

  .nav-link {
    font-size: var(--text-subheading);
    font-weight: var(--font-weight-light);
    color: var(--color-carbon);
    padding: var(--spacing-16);
  }

  .mobile-overlay {
    display: block;
  }
}
</style>
