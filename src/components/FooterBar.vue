<script setup>
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-inner">
        <div class="footer-left">
          <p class="footer-copyright">
            © {{ currentYear }} Sumit Kumar Khadanga
          </p>
          <p class="footer-meta">
            BT22GCS213 · NIIT University
          </p>
        </div>

        <div class="footer-right">
          <a
            href="https://github.com/SKYLINE217"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-link"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/sumit-khadanga"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-link"
          >
            LinkedIn
          </a>
          <a
            href="mailto:sumit.khadanga22@st.niituniversity.in"
            class="footer-link"
          >
            Email
          </a>
        </div>
      </div>

      <div class="footer-divider"></div>

      <p class="footer-tagline">
        Built with precision. Secured by design.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--surface-abyss);
  padding: var(--spacing-56) 0 var(--spacing-32);
  border-top: 1px solid rgba(112, 112, 125, 0.1);
}

.footer-inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-32);
  flex-wrap: wrap;
}

.footer-copyright {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-silver);
}

.footer-meta {
  font-family: var(--font-body);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: var(--color-lead);
  margin-top: var(--spacing-4);
}

.footer-right {
  display: flex;
  gap: var(--spacing-24);
}

.footer-link {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-silver);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-link:hover {
  color: var(--color-starlight);
}

.footer-divider {
  width: 100%;
  height: 1px;
  background: rgba(112, 112, 125, 0.1);
  margin: var(--spacing-32) 0;
}

.footer-tagline {
  font-family: var(--font-body);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: var(--color-lead);
  text-align: center;
  letter-spacing: 0.08em;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .footer-inner {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .footer-right {
    gap: var(--spacing-16);
  }
}
</style>
