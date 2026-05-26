<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const site = computed(() => content.site)
const year = new Date().getFullYear()

const quickLinks = [
  { label: 'Our History', url: '#', icon: 'mdi-history' },
  { label: 'Mission & Vision', url: '#', icon: 'mdi-bullseye-arrow' },
  { label: 'Workshops', url: '#upcoming', icon: 'mdi-calendar-blank-outline' },
  { label: 'Mentors', url: '#mentors', icon: 'mdi-account-tie-outline' },
  { label: 'FAQ', url: '#faq', icon: 'mdi-help-circle-outline' },
]
const productLinks = [
  { label: 'Open demat account', url: '#', icon: 'mdi-account-plus-outline' },
  { label: 'Mynt platform', url: '#', icon: 'mdi-chart-box-outline' },
  { label: 'Zebu Algo', url: '#', icon: 'mdi-cog-outline' },
  { label: 'About Zebu', url: 'https://www.zebuetrade.com/', icon: 'mdi-information-outline' },
]
const legalLinks = [
  { label: 'Grievance policy', url: '#', icon: 'mdi-shield-alert-outline' },
  { label: 'Privacy policy', url: '#', icon: 'mdi-lock-outline' },
  { label: 'Terms & conditions', url: '#', icon: 'mdi-file-document-outline' },
  { label: 'Contact us', url: '#', icon: 'mdi-email-outline' },
]
</script>

<template>
  <v-footer class="zebu-footer pa-0" :border="false">
    <v-container class="footer-container">
      <div v-if="site" class="footer-top">
        <!-- Brand column -->
        <div class="footer-brand">
          <div class="footer-logo">
            <v-avatar size="32" color="primary" class="text-white font-weight-bold">Z</v-avatar>
            <span class="footer-logo__name">Zebu <span class="footer-logo__sub">Workshops</span></span>
          </div>
          <p class="footer-body">
            Live, in-person workshops by Zebu Share &amp; Wealth Managements Pvt. Ltd. — taught by working market participants since 2013.
          </p>
          <p class="footer-meta">SEBI Reg. No. {{ site.brand.sebiId }}</p>
          <div class="social-row">
            <a
              v-for="s in site.footer.social"
              :key="s.icon"
              :href="s.url"
              target="_blank"
              rel="noopener"
              class="social-btn"
              :aria-label="s.icon"
            >
              <v-icon size="16">{{ s.icon }}</v-icon>
            </a>
          </div>
        </div>

        <!-- Quick links -->
        <div class="footer-col">
          <div class="footer-heading">
            <span>Quick Links</span>
            <span class="footer-heading__bar" aria-hidden="true"></span>
          </div>
          <ul class="footer-links">
            <li v-for="l in quickLinks" :key="l.label">
              <a :href="l.url">
                <v-icon size="14" class="footer-link__icon">{{ l.icon }}</v-icon>
                {{ l.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Products -->
        <div class="footer-col">
          <div class="footer-heading">
            <span>Products</span>
            <span class="footer-heading__bar" aria-hidden="true"></span>
          </div>
          <ul class="footer-links">
            <li v-for="l in productLinks" :key="l.label">
              <a :href="l.url">
                <v-icon size="14" class="footer-link__icon">{{ l.icon }}</v-icon>
                {{ l.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Company / legal -->
        <div class="footer-col">
          <div class="footer-heading">
            <span>Company</span>
            <span class="footer-heading__bar" aria-hidden="true"></span>
          </div>
          <ul class="footer-links">
            <li v-for="l in legalLinks" :key="l.label">
              <a :href="l.url">
                <v-icon size="14" class="footer-link__icon">{{ l.icon }}</v-icon>
                {{ l.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p v-if="site" class="footer-disclaimer">{{ site.footer.disclaimer }}</p>

      <hr class="footer-divider" />

      <div class="footer-bottom">
        <span class="footer-meta">© {{ year }} Zebu Share &amp; Wealth Managements Pvt. Ltd.</span>
        <span class="footer-meta">{{ site?.footer.address }}</span>
      </div>
    </v-container>
  </v-footer>
</template>

<style scoped>
.zebu-footer {
  background: var(--zebu-cream) !important;
  border-top: 1px solid var(--zebu-cream-strong);
  color: var(--zebu-text);
  width: 100%;
}

.footer-container { padding-block: 72px 28px; }

.footer-top {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 48px;
  align-items: start;
}
@media (max-width: 960px) {
  .footer-top { grid-template-columns: 1fr 1fr; gap: 40px 24px; }
}
@media (max-width: 600px) {
  .footer-top { grid-template-columns: 1fr; gap: 36px; }
}

.footer-brand { max-width: 360px; }

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.footer-logo__name {
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--zebu-text);
}
.footer-logo__sub {
  font-weight: 400;
  color: var(--zebu-text-muted);
}

.footer-heading {
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--zebu-text);
  margin-bottom: 18px;
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
}
.footer-heading__bar {
  width: 28px;
  height: 2px;
  background: var(--zebu-primary);
  border-radius: 2px;
}

.footer-body {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--zebu-text-muted);
  margin: 0 0 12px;
}

.footer-meta {
  font-size: 0.78rem;
  color: var(--zebu-text-muted);
  letter-spacing: 0.01em;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.footer-links a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.92rem;
  color: var(--zebu-text);
  transition: color 0.15s ease, gap 0.15s ease;
}
.footer-link__icon {
  color: var(--zebu-text-muted);
  transition: color 0.15s ease;
}
.footer-links a:hover {
  color: var(--zebu-primary);
}
.footer-links a:hover .footer-link__icon {
  color: var(--zebu-primary);
}

.social-row {
  display: flex;
  gap: 8px;
  margin-top: 22px;
}
.social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--zebu-cream-strong);
  border-radius: 8px;
  color: var(--zebu-text);
  transition: all 0.15s ease;
  background: var(--zebu-surface);
}
.social-btn:hover {
  border-color: var(--zebu-primary);
  color: var(--zebu-primary);
  background: var(--zebu-primary-soft);
}

.footer-disclaimer {
  margin: 48px 0 0;
  font-size: 0.78rem;
  line-height: 1.65;
  color: var(--zebu-text-muted);
  max-width: 80ch;
}

.footer-divider {
  height: 1px;
  width: 100%;
  background: var(--zebu-cream-strong);
  border: 0;
  margin: 28px 0 24px;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
}
</style>
