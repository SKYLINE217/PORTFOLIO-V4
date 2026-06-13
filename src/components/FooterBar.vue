<script setup>
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="section-dark footer">
    <div class="container">
      <div class="footer-layout">
        <div class="footer-brand">
          <h2 class="footer-logo">sumit khadanga</h2>
          <p class="footer-tagline">Built with precision. Secured by design.</p>
        </div>

        <div class="footer-links">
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

      <div class="footer-bottom">
        <p class="footer-copy">© {{ currentYear }} Sumit Kumar Khadanga. All rights reserved.</p>
        <p class="footer-meta">BT22GCS213 · NIIT University</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-top: var(--spacing-80);
  padding-bottom: var(--spacing-40);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-layout {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: var(--spacing-80);
}

.footer-logo {
  font-family: var(--font-primary);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-light);
  color: var(--color-paper-white);
  margin-bottom: var(--spacing-16);
  letter-spacing: -0.02em;
}

.footer-tagline {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  color: var(--color-smoke);
}

.footer-links {
  display: flex;
  gap: var(--spacing-32);
}

.footer-link {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: var(--color-paper-white);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--spacing-32);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-copy,
.footer-meta {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  color: var(--color-smoke);
}

@media (max-width: 768px) {
  .footer-layout {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-48);
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-16);
  }
}
</style>
