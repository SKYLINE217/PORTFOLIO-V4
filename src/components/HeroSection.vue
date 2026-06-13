<script setup>
import { useTypewriter } from '../composables/useTypewriter'
import heroBg from '../assets/images/hero-bg.png'

const { displayText } = useTypewriter([
  'Cybersecurity',
  'Forensics',
  'Defense',
], { typeSpeed: 100, deleteSpeed: 60, pauseDuration: 2500 })

function scrollToWork() {
  const el = document.querySelector('#projects')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section id="hero" class="hero">
    <!-- Full-bleed dark background with organic 3D render -->
    <div class="hero-bg" :style="{ backgroundImage: `url(${heroBg})` }"></div>

    <!-- Content centered over black frame -->
    <div class="hero-content">
      <h1 class="hero-title hero-entrance-1">
        Sumit Kumar<br/>Khadanga
      </h1>

      <div class="hero-role hero-entrance-2">
        <span class="role-text">{{ displayText }}</span>
        <span class="role-cursor"></span>
      </div>
    </div>

    <!-- Scroll indicator — circular text path -->
    <div class="scroll-indicator hero-entrance-3" @click="scrollToWork">
      <svg viewBox="0 0 100 100" class="scroll-circle">
        <defs>
          <path id="circlePath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text>
          <textPath href="#circlePath" startOffset="0%">
            SCROLL TO EXPLORE · SCROLL TO EXPLORE ·
          </textPath>
        </text>
      </svg>
      <div class="scroll-arrow">↓</div>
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
  background: var(--color-ink-black);
}

/* Full-bleed 3D organic render background */
.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.5;
}

/* Content — centered statement */
.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: var(--spacing-40);
}

/* Title — monumental whisper-weight */
.hero-title {
  font-family: var(--font-primary);
  font-size: var(--text-hero);
  font-weight: var(--font-weight-light);
  line-height: var(--leading-hero);
  color: var(--color-paper-white);
  letter-spacing: -0.02em;
  margin-bottom: var(--spacing-40);
}

/* Typewriter role */
.hero-role {
  font-family: var(--font-primary);
  font-size: var(--text-subheading);
  font-weight: var(--font-weight-regular);
  color: var(--color-smoke);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  min-height: 1.3em;
}

.role-cursor {
  display: inline-block;
  width: 1px;
  height: 1em;
  background: var(--color-paper-white);
  margin-left: 2px;
  vertical-align: text-bottom;
  animation: cursorBlink 900ms step-end infinite;
}

@keyframes cursorBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Scroll indicator — circular text */
.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 40px;
  width: 90px;
  height: 90px;
  cursor: pointer;
  z-index: 3;
}

.scroll-circle {
  width: 90px;
  height: 90px;
  animation: rotateScroll 12s linear infinite;
}

.scroll-circle text {
  font-family: var(--font-system);
  font-size: 8.5px;
  fill: var(--color-paper-white);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.scroll-arrow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--color-paper-white);
  font-size: 14px;
  font-weight: var(--font-weight-light);
}

@keyframes rotateScroll {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .hero-title {
    font-size: clamp(40px, 12vw, 80px);
  }

  .hero-role {
    font-size: var(--text-body);
  }

  .scroll-indicator {
    width: 70px;
    height: 70px;
    bottom: 24px;
    left: 24px;
  }

  .scroll-circle {
    width: 70px;
    height: 70px;
  }
}
</style>
