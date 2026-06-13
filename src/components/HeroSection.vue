<script setup>
import { useTypewriter } from '../composables/useTypewriter'
import heroBg from '../assets/images/hero-bg.png'

const { displayText } = useTypewriter([
  'Cybersecurity Engineer',
  'Memory Forensics',
  'Malware Analyst',
  'CTF Player',
  'Digital Forensics',
])

function scrollToContact() {
  const el = document.querySelector('#contact')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function scrollToProjects() {
  const el = document.querySelector('#projects')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section id="hero" class="hero">
    <!-- Background image layer -->
    <div class="hero-bg" :style="{ backgroundImage: `url(${heroBg})` }"></div>

    <!-- Gradient overlay -->
    <div class="hero-overlay"></div>

    <!-- Scan line effect -->
    <div class="hero-scanline"></div>

    <!-- Content -->
    <div class="hero-content container">
      <div class="hero-badge hero-entrance-1">
        <span class="badge-dot"></span>
        Available for opportunities
      </div>

      <h1 class="hero-title hero-entrance-2">
        Sumit Kumar<br />
        <span class="hero-title-accent">Khadanga</span>
      </h1>

      <div class="hero-typewriter hero-entrance-3">
        <span class="typewriter-text">{{ displayText }}</span>
        <span class="typewriter-cursor">|</span>
      </div>

      <p class="hero-description hero-entrance-4">
        Building tools that analyze, decode, and defend.
        Specializing in memory forensics, malware analysis,
        and automated security tooling.
      </p>

      <div class="hero-actions hero-entrance-5">
        <button class="btn-primary" @click="scrollToContact">
          Get in Touch
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <button class="btn-ghost" @click="scrollToProjects">
          View Work
        </button>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="hero-scroll-indicator hero-entrance-5">
      <div class="scroll-line"></div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Background */
.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 40%;
  background-repeat: no-repeat;
  transform: scale(1.05);
  animation: heroZoom 20s ease-in-out infinite alternate;
}

@keyframes heroZoom {
  from { transform: scale(1.05); }
  to { transform: scale(1.12); }
}

/* Overlay gradient */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(23, 23, 33, 0.4) 0%,
    rgba(23, 23, 33, 0.6) 40%,
    rgba(23, 23, 33, 0.85) 70%,
    var(--color-deep-space) 100%
  );
}

/* Subtle scan line */
.hero-scanline {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(82, 102, 235, 0.02) 2px,
    rgba(82, 102, 235, 0.02) 4px
  );
  pointer-events: none;
}

/* Content */
.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding-top: 120px;
  padding-bottom: 80px;
}

/* Badge */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-silver);
  background: rgba(39, 39, 53, 0.6);
  border: 1px solid rgba(112, 112, 125, 0.2);
  padding: var(--spacing-8) var(--spacing-20);
  border-radius: var(--radius-pill);
  margin-bottom: var(--spacing-40);
  backdrop-filter: blur(8px);
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: #4ade80;
  border-radius: 50%;
  animation: pulse-glow-green 2s ease-in-out infinite;
}

@keyframes pulse-glow-green {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.4); }
  50% { box-shadow: 0 0 12px 3px rgba(74, 222, 128, 0.2); }
}

/* Title */
.hero-title {
  font-family: var(--font-display);
  font-size: var(--text-display);
  font-weight: var(--font-weight-light);
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-display);
  color: var(--color-starlight);
  margin-bottom: var(--spacing-24);
}

.hero-title-accent {
  background: linear-gradient(135deg, var(--color-mercury-blue) 0%, #7c8cf5 50%, var(--color-ghost-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Typewriter */
.hero-typewriter {
  font-family: var(--font-body);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-silver);
  margin-bottom: var(--spacing-24);
  min-height: 1.4em;
}

.typewriter-cursor {
  animation: typewriter-cursor 800ms infinite;
  color: var(--color-mercury-blue);
  font-weight: var(--font-weight-light);
}

/* Description */
.hero-description {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-silver);
  max-width: 540px;
  margin: 0 auto var(--spacing-40);
  line-height: 1.7;
}

/* Actions */
.hero-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-16);
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-medium);
  color: var(--color-pure-white);
  background: var(--color-mercury-blue);
  padding: var(--spacing-16) var(--spacing-32);
  border-radius: var(--radius-pill);
  border: none;
  cursor: pointer;
  transition: background-color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
}

.btn-primary:hover {
  background: var(--color-mercury-blue-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(82, 102, 235, 0.3);
}

.btn-ghost {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-weight-medium);
  color: var(--color-starlight);
  background: transparent;
  border: 1px solid rgba(112, 112, 125, 0.3);
  padding: var(--spacing-16) var(--spacing-32);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.btn-ghost:hover {
  border-color: var(--color-mercury-blue);
  background: rgba(82, 102, 235, 0.06);
}

/* Scroll Indicator */
.hero-scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
}

.scroll-line {
  width: 1px;
  height: 48px;
  background: linear-gradient(180deg, var(--color-mercury-blue), transparent);
  animation: scroll-pulse 2s ease-in-out infinite;
}

@keyframes scroll-pulse {
  0%, 100% { opacity: 0.3; transform: scaleY(0.6); }
  50% { opacity: 1; transform: scaleY(1); }
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .hero-title {
    font-size: clamp(32px, 8vw, 49px);
  }

  .hero-typewriter {
    font-size: var(--text-subheading);
  }

  .hero-content {
    padding-top: 100px;
  }

  .hero-description {
    font-size: var(--text-body-sm);
  }
}
</style>
