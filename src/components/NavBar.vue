<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 60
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
  <header id="navbar" class="nav-entrance" :class="{ 'nav--scrolled': isScrolled }">
    <nav class="nav-inner container">
      <a href="#" class="nav-logo" @click.prevent="scrollToSection('#hero')">
        <span class="logo-mark">S</span>
        <span class="logo-text">Sumit</span>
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

      <a
        href="#contact"
        class="nav-cta"
        @click.prevent="scrollToSection('#contact')"
      >
        Let's Talk
      </a>

      <button
        class="mobile-toggle"
        :class="{ 'mobile-toggle--open': isMobileMenuOpen }"
        @click="toggleMobileMenu"
        aria-label="Toggle navigation menu"
      >
        <span></span>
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
  padding: var(--spacing-16) 0;
  transition: background-color var(--transition-base),
              backdrop-filter var(--transition-base),
              border-color var(--transition-base);
  border-bottom: 1px solid transparent;
}

header.nav--scrolled {
  background-color: rgba(23, 23, 33, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom-color: rgba(112, 112, 125, 0.15);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-32);
}

/* Logo */
.nav-logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-12);
  text-decoration: none;
  color: var(--color-starlight);
}

.nav-logo:hover {
  color: var(--color-starlight);
}

.logo-mark {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-mercury-blue);
  color: var(--color-pure-white);
  border-radius: var(--radius-md);
  font-family: var(--font-display);
  font-size: var(--text-subheading);
  font-weight: var(--font-weight-semibold);
  letter-spacing: -0.02em;
}

.logo-text {
  font-family: var(--font-display);
  font-size: var(--text-subheading);
  font-weight: var(--font-weight-medium);
  letter-spacing: 0.01em;
}

/* Nav Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
}

.nav-link {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-silver);
  padding: var(--spacing-8) var(--spacing-16);
  border-radius: var(--radius-pill);
  transition: color var(--transition-fast), background-color var(--transition-fast);
  text-decoration: none;
}

.nav-link:hover {
  color: var(--color-starlight);
  background-color: var(--surface-interactive);
}

/* CTA Button */
.nav-cta {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-starlight);
  background: rgba(205, 221, 255, 0.12);
  padding: var(--spacing-8) var(--spacing-20);
  border-radius: var(--radius-pill-lg);
  text-decoration: none;
  transition: background-color var(--transition-fast), color var(--transition-fast);
  white-space: nowrap;
}

.nav-cta:hover {
  background: rgba(205, 221, 255, 0.22);
  color: var(--color-pure-white);
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: var(--spacing-8);
  cursor: pointer;
  z-index: 1001;
}

.mobile-toggle span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--color-starlight);
  border-radius: 1px;
  transition: transform var(--transition-base), opacity var(--transition-fast);
}

.mobile-toggle--open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.mobile-toggle--open span:nth-child(2) {
  opacity: 0;
}

.mobile-toggle--open span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile Overlay */
.mobile-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(23, 23, 33, 0.6);
  z-index: 999;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .nav-cta {
    display: none;
  }

  .mobile-toggle {
    display: flex;
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 280px;
    height: 100vh;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 100px var(--spacing-32) var(--spacing-32);
    background: var(--surface-abyss);
    border-left: 1px solid rgba(112, 112, 125, 0.15);
    transition: right var(--transition-base);
    z-index: 1000;
    gap: var(--spacing-4);
  }

  .nav-links--open {
    right: 0;
  }

  .nav-link {
    font-size: var(--text-body);
    width: 100%;
    padding: var(--spacing-12) var(--spacing-16);
  }

  .mobile-overlay {
    display: block;
  }
}
</style>
