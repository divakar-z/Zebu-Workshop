<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'
import BrandLogo from '@/components/layout/BrandLogo.vue'
import whatsappIcon from '@/assets/footer/whatap.svg'
import facebookIcon from '@/assets/footer/facebook.svg'
import twitterIcon from '@/assets/footer/twitter-x.svg'
import youtubeIcon from '@/assets/footer/youtube.svg'
import instagramIcon from '@/assets/footer/instagram.svg'
import pinterestIcon from '@/assets/footer/pinterest.svg'

const content = useContentStore()
const site = computed(() => content.site)
const year = new Date().getFullYear()

const socialLinks = [
  { name: 'WhatsApp', image: whatsappIcon, link: 'https://www.whatsapp.com/channel/0029VansPWRDOQIRL3jfBg1C' },
  { name: 'Facebook', image: facebookIcon, link: 'https://www.facebook.com/zebuetrade/' },
  { name: 'Twitter', image: twitterIcon, link: 'https://x.com/zebu_official' },
  { name: 'YouTube', image: youtubeIcon, link: 'https://www.youtube.com/channel/UCKbEVG1fH1TwkNDe6OM-zxg' },
  { name: 'Instagram', image: instagramIcon, link: 'https://www.instagram.com/zebu_official/' },
  { name: 'Pinterest', image: pinterestIcon, link: 'https://pin.it/6xldl8r2D' },
]

const quickLinks = [
  { label: 'Our History', url: '#' },
  { label: 'Mission & Vision', url: '#' },
  { label: 'Workshops', url: '#upcoming' },
  { label: 'Mentors', url: '#mentors' },
  { label: 'FAQ', url: '#faq' },
]
const productLinks = [
  { label: 'Open demat account', url: '#' },
  { label: 'Mynt platform', url: '#' },
  { label: 'Zebu Algo', url: '#' },
  { label: 'About Zebu', url: 'https://www.zebuetrade.com/' },
]
const legalLinks = [
  { label: 'Grievance policy', url: '#' },
  { label: 'Privacy policy', url: '#' },
  { label: 'Terms & conditions', url: '#' },
  { label: 'Contact us', url: '#' },
]

const contactInfo = [
  { icon: 'mdi-phone-outline', label: '(+91) 93 8010 8010', href: 'tel:+919380108010' },
  { icon: 'mdi-send-outline', label: 'assist@zebuetrade.com', href: 'mailto:assist@zebuetrade.com' },
]
</script>

<template>
  <v-footer class="zebu-footer pa-0" :border="false">
    <v-container class="footer-container">
      <div v-if="site" class="footer-top">
        <!-- Brand column -->
        <div class="footer-brand">
          <div class="footer-logo">
            <BrandLogo :width="120" :height="64" />
          </div>
          <p class="footer-body">
            Live, in-person workshops by Zebu Share &amp; Wealth Managements Pvt. Ltd. taught by working market participants since 2013.
          </p>
          <ul class="reg-list">
            <li><span class="reg-list__label">Registration No</span><span class="reg-list__value">INZ000174634</span></li>
            <li><span class="reg-list__label">CDSL</span><span class="reg-list__value">12080400</span></li>
            <li><span class="reg-list__label">AMFI ARN</span><span class="reg-list__value">113118</span></li>
            <li><span class="reg-list__label">Research Analyst</span><span class="reg-list__value">INH200006044</span></li>
            <li><span class="reg-list__label">APMI Code / APRN Code</span><span class="reg-list__value">APRN00910</span></li>
            <li><span class="reg-list__label">Investment Advisor SEBI Reg No</span><span class="reg-list__value">INA000017815</span></li>
            <li><span class="reg-list__label">IRDA</span><span class="reg-list__value">CA0781</span></li>
          </ul>
          <div class="social-row">
            <a
              v-for="s in socialLinks"
              :key="s.name"
              :href="s.link"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn"
              :aria-label="s.name"
            >
              <img :src="s.image" :alt="s.name" />
            </a>
          </div>

          <ul class="contact-list">
            <li v-for="c in contactInfo" :key="c.label">
              <a :href="c.href">
                <v-icon size="16" class="contact-list__icon">{{ c.icon }}</v-icon>
                <span>{{ c.label }}</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Quick links -->
        <div class="footer-col">
          <div class="footer-heading">
            <span>Quick Links</span>
          </div>
          <ul class="footer-links">
            <li v-for="l in quickLinks" :key="l.label">
              <a :href="l.url">
                <span>{{ l.label }}</span>
                <v-icon size="14" class="footer-link__chev">mdi-chevron-right</v-icon>
              </a>
            </li>
          </ul>
        </div>

        <!-- Products -->
        <div class="footer-col">
          <div class="footer-heading">
            <span>Products</span>
          </div>
          <ul class="footer-links">
            <li v-for="l in productLinks" :key="l.label">
              <a :href="l.url">
                <span>{{ l.label }}</span>
                <v-icon size="14" class="footer-link__chev">mdi-chevron-right</v-icon>
              </a>
            </li>
          </ul>
        </div>

        <!-- Company / legal -->
        <div class="footer-col">
          <div class="footer-heading">
            <span>Company</span>
          </div>
          <ul class="footer-links">
            <li v-for="l in legalLinks" :key="l.label">
              <a :href="l.url">
                <span>{{ l.label }}</span>
                <v-icon size="14" class="footer-link__chev">mdi-chevron-right</v-icon>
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
  /* background: var(--zebu-cream) !important; */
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
  margin-left: -4px;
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
  font-size: 1rem;
  font-weight: 70;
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
  font-size: .9rem;
  line-height: 1.6;
  font-weight: 70;
  color: var(--zebu-text-muted);
  margin: 0 0 12px;
}

.footer-meta {
  font-size: .9rem;
  font-weight: 70;
  color: var(--zebu-text-muted);
  letter-spacing: 0.01em;
}

.reg-list {
  list-style: none;
  padding: 0;
  margin: 10px 0 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.reg-list li {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: .9rem;
  line-height: 1.5;
  color: var(--zebu-text-muted);
  letter-spacing: 0.01em;
}
.reg-list__label { color: var(--zebu-text-muted);font-weight: 70; }
.reg-list__label::after {
  content: ':';
  margin-left: 1px;
}
.reg-list__value {
  color: var(--zebu-text-muted);
  font-weight: 70;
  font-feature-settings: 'tnum';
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
  gap: 6px;
  font-family: 'tenon', var(--zebu-font, sans-serif);
  font-size: .9rem;
  font-weight: 70;
  color: var(--zebu-text-muted);
  transition: color 0.15s ease, gap 0.15s ease;
}
.footer-link__chev {
  color: var(--zebu-text);
  transition: transform 0.15s ease, color 0.15s ease;
}
.footer-links a:hover {
  color: var(--zebu-primary);
  gap: 10px;
}
.footer-links a:hover .footer-link__chev {
  color: var(--zebu-primary);
}

.contact-list {
  list-style: none;
  padding: 0;
  margin: 22px 0 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.contact-list a {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: 'tenon', var(--zebu-font, sans-serif);
  font-size: .9rem;
  font-weight: 70;
  color: var(--zebu-text);
  transition: color 0.15s ease;
}
.contact-list__icon {
  color: var(--zebu-text);
}
.contact-list a:hover {
  color: var(--zebu-primary);
}
.contact-list a:hover .contact-list__icon {
  color: var(--zebu-primary);
}

.social-row {
  display: flex;
  gap: 10px;
  margin-top: 22px;
}
.social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #E5EBEC;
  transition: background 0.15s ease, transform 0.15s ease;
}
.social-btn img {
  width: 60%;
  height: 60%;
  object-fit: contain;
}
.social-btn:hover {
  background: #d4dcde;
  transform: translateY(-1px);
}

.footer-disclaimer {
  margin: 48px 0 0;
  font-size: .9rem;
  font-weight: 70;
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

@media (max-width: 960px) {
  .footer-container { padding-block: 48px 24px; }
  .footer-heading { font-size: 17px; }
  .footer-body { font-size: 16px; }
  .footer-links a { font-size: 16px; }
  .contact-list a { font-size: 16px; }
  .reg-list li { font-size: 14px; }
  .footer-meta { font-size: 14px; }
  .footer-disclaimer { font-size: 14px; line-height: 1.6; margin-top: 36px; }
}
@media (max-width: 600px) {
  .footer-container { padding-block: 36px 20px; }
  .footer-heading { font-size: 16px; margin-bottom: 12px; }
  .footer-body { font-size: 15px; }
  .footer-links { gap: 10px; }
  .footer-links a { font-size: 15px; }
  .contact-list { margin-top: 16px; gap: 12px; }
  .contact-list a { font-size: 15px; }
  .reg-list li { font-size: 13px; }
  .footer-meta { font-size: 13px; }
  .footer-disclaimer { font-size: 13px; margin-top: 28px; }
}
</style>
