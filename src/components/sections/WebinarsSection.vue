<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content'
import { useDragScroll } from '@/composables/useDragScroll'
import img2 from '@/assets/2.png'
import img3 from '@/assets/3.png'

const cardImages = [img2, img3]

const content = useContentStore()
const router = useRouter()

const SELECTED_KEY = 'zebu:selectedWorkshop'

const items = computed(() => content.webinars.slice(0, 6))

const webinarsTrack = ref(null)
const { scrollByCards: scrollByCardsRaw } = useDragScroll(webinarsTrack)
const scrollByCards = (dir) => scrollByCardsRaw(dir, 3)

function handleCardClick(w) {
  try { localStorage.setItem(SELECTED_KEY, JSON.stringify(w)) } catch (e) { /* ignore */ }
  router.push({ name: 'webinar-detail', params: { id: w.id } })
}

function parseDate(label = '') {
  const parts = label.split('Â·').map(s => s.trim())
  const [day, month] = (parts[0] || '').split(' ')
  return { day: day || '', month: month || '', suffix: parts[1] || '' }
}

const assetUrls = import.meta.glob('@/assets/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
function resolveImage(name) {
  if (!name) return ''
  const match = Object.entries(assetUrls).find(([k]) => k.endsWith(`/${name}`))
  return match ? match[1] : ''
}
</script>

<template>
  <section v-if="items.length" id="webinars" class="zebu-section mt-16 webinars-shell">
    <v-container class="webinars-card">
      <div class="webinars-header">
        <div class="section-head">
          <div class="reveal">
            <span class="zebu-eyebrow">Free webinars</span>
            <h2 class="zebu-heading">Quick, free sessions you can drop into</h2>
          </div>
          <div class="reveal" style="--reveal-delay: 80ms;">
            <p class="zebu-subheading">
              Bite-sized live sessions on market events, outlook, and tactical playbooks. No fee, just a Zoom link.
            </p>
          </div>
        </div>

        <div class="view-all-row reveal">
          <router-link to="/webinars" class="view-all-link">
            View all webinars
            <v-icon size="16">mdi-arrow-right</v-icon>
          </router-link>
        </div>
      </div>

      <div class="webinars-carousel">
        <button
          type="button"
          class="webinars-nav webinars-nav--prev"
          aria-label="Previous webinars"
          @click.stop.prevent="scrollByCards(-1)"
          @mousedown.stop
        >
          <v-icon size="22">mdi-chevron-left</v-icon>
        </button>

        <div ref="webinarsTrack" class="webinars-list">
        <article
          v-for="(w, i) in items"
          :key="w.id"
          class="zebu-card webinar-card reveal"
          :style="`--reveal-delay: ${i * 90}ms;`"
          role="link"
          tabindex="0"
          @click="handleCardClick(w)"
          @keydown.enter.prevent="handleCardClick(w)"
          @keydown.space.prevent="handleCardClick(w)"
        >
          <div class="webinar-card__media">
            <img
              :src="cardImages[i % cardImages.length]"
              :alt="w.title"
              class="webinar-card__img"
              loading="lazy"
            />
            <span class="webinar-card__date">
              <v-icon size="14" class="webinar-date__icon">mdi-calendar-blank-outline</v-icon>
              <strong>{{ parseDate(w.dateLabel).day }}</strong>
              <span>{{ parseDate(w.dateLabel).month }}</span>
            </span>
          </div>

          <div class="webinar-card__content">
            <div class="webinar-card__head">
              <span class="webinar-kind" :class="{ 'webinar-kind--free': !w.price }">
                {{ w.category || 'Webinar' }}
              </span>
            </div>

            <h3 class="webinar-title">{{ w.title }}</h3>
            <p class="webinar-subtitle">{{ w.description }}</p>

            <div class="webinar-meta-row">
              <span class="meta-item">{{ w.mentor }}</span>
              <span class="dot">·</span>
              <span class="meta-item">{{ w.duration }}</span>
            </div>

            <div class="webinar-foot">
              <span v-if="!w.price" class="webinar-price">Free</span>
              <span v-else class="webinar-price webinar-price--paid">₹{{ w.price.toLocaleString('en-IN') }}</span>
            </div>
          </div>
        </article>
        </div>

        <button
          type="button"
          class="webinars-nav webinars-nav--next"
          aria-label="Next webinars"
          @click.stop.prevent="scrollByCards(1)"
          @mousedown.stop
        >
          <v-icon size="22">mdi-chevron-right</v-icon>
        </button>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.webinars-shell {
  padding-top: clamp(2px, 1vw, 10px);
  padding-bottom: clamp(12px, 1vw, 24px);
  padding-inline: clamp(12px, 10vw, 24px);
  background: transparent;
}
.webinars-card {
  position: relative;
  padding: clamp(28px, 4vw, 56px) clamp(24px, 3vw, 40px);
  margin: 0 auto;
  width: 95%;
  max-width: none;
  min-height: clamp(560px, 85vh, 900px);
  isolation: isolate;
  background: #FFE5D1;
  border-radius: clamp(20px, 2vw, 32px);
  overflow: visible;
  display: flex;
  flex-direction: column;
}
@media (max-width: 960px) {
  .webinars-card { min-height: clamp(500px, 85vh, 800px); }
}
@media (max-width: 600px) {
  .webinars-card { min-height: auto; }
}

.webinars-header {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
.webinars-header .section-head { margin-bottom: 14px; }
.webinars-header .view-all-row { margin: -4px 0 0; }
.webinars-card .webinars-list {
  position: relative;
  z-index: 2;
  margin-top: clamp(20px, 2.5vw, 32px);
}
.webinars-card .webinars-list > .webinar-card {
  align-self: stretch;
  height: auto;
}
@media (max-width: 768px) {
  .webinars-card .webinars-list {
    margin-top: 16px;
  }
}
.webinars-card .webinars-list {
  max-width: 100%;
  margin-inline: auto;
  position: relative;
  z-index: 2;
}

.section-head { margin-bottom: 28px; }

.view-all-row {
  display: flex;
  justify-content: flex-end;
  margin: -8px 0 18px;
}
.view-all-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 1.2rem;
  font-weight: 70;
  color: var(--zebu-primary-dark);
  background: transparent;
  border: 0;
  border-radius: 0;
  letter-spacing: 0;
  text-decoration: none;
  transition: color 0.18s ease, border-color 0.18s ease;
}
.view-all-link:hover {
  color: var(--zebu-primary);
  border-bottom-color: var(--zebu-primary-dark);
  background: transparent;
}
.view-all-link .v-icon { transition: transform 0.15s ease; }
.view-all-link:hover .v-icon { transform: translateX(3px); }

/* ----- Cards: drag-scroll carousel ----- */
.webinars-carousel {
  position: relative;
  padding-inline: 25px;
}
.webinars-list {
  display: flex;
  align-items: stretch;
  gap: 20px;
  overflow-x: auto;
  overflow-y: visible;
  touch-action: pan-y;
  overscroll-behavior-x: contain;
  padding: 4px 4px 16px;
  margin-inline: -4px;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-behavior: smooth;
}
.webinars-list::-webkit-scrollbar { display: none; }
.webinars-list > .webinar-card {
  flex: 0 0 calc((100% - 20px * 2) / 3);
}
@media (max-width: 1100px) {
  .webinars-list > .webinar-card { flex-basis: calc((100% - 20px) / 2); }
}
@media (max-width: 768px) {
  .webinars-list { gap: 14px; }
  .webinars-list > .webinar-card { flex-basis: 86%; }
}

.webinars-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  background: #fff;
  border: 1.5px solid rgba(11, 31, 77, 0.18);
  color: rgba(11, 31, 77, 0.7);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.85;
  box-shadow: 0 4px 14px rgba(11, 31, 77, 0.08);
  transition: opacity 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}
.webinars-carousel:hover .webinars-nav { opacity: 1; }
@media (hover: none) {
  .webinars-nav { display: none; }
}
.webinars-nav:hover {
  background: #fff;
  border-color: rgba(11, 31, 77, 0.45);
  color: var(--zebu-text);
}
.webinars-nav:active { transform: translateY(-50%) scale(0.96); }
.webinars-nav--prev { left: 6px; }
.webinars-nav--next { right: 6px; }
@media (max-width: 768px) {
  .webinars-carousel { padding-inline: 0; }
  .webinars-nav--prev { left: -4px; }
  .webinars-nav--next { right: -4px; }
}
@media (max-width: 600px) {
  .webinars-nav { width: 38px; height: 38px; }
}

.webinar-card {
  position: relative;
  padding: 0;
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 0;
  cursor: pointer;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--zebu-border);
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.webinar-card:hover {
  background-color: #f8f6f6 !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}
.webinar-card:focus-visible {
  outline: 2px solid var(--zebu-primary);
  outline-offset: 2px;
}

.webinar-card__media {
  position: relative;
  overflow: hidden;
  min-height: 100%;
}
.webinar-card__img {
  position: absolute;
  inset: 0;
  margin: auto;
  border-radius: 15px;
  width: 90%;
  height: 90%;
  object-fit: cover;
  display: block;
}
.webinar-card__date {
  position: absolute;
  top: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  color: var(--zebu-text);
  font-feature-settings: 'tnum';
  line-height: 1;
  box-shadow: 0 2px 6px rgba(0,0,0,0.06);
}
.webinar-card__date strong,
.webinar-card__date span {
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--zebu-text);
}
.webinar-chip--overlay {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #fff;
  padding: 4px 9px;
  border-radius: 999px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.06);
}

.webinar-card__content {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 240px;
}
.webinar-card__head {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
}
.webinar-date__icon { color: var(--zebu-primary); }
.webinar-kind {
  font-size: 1.1rem;
  font-weight: 70;
  color: var(--zebu-primary);
  letter-spacing: -0.005em;
}
.webinar-kind--free { color: #0BA85F; }
.webinar-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 700;
  color: #C73A1E;
  letter-spacing: 0.02em;
}
.webinar-chip__dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #C73A1E;
  box-shadow: 0 0 0 3px rgba(199, 58, 30, 0.18);
}

.webinar-title {
  font-family: var(--zebu-font);
  font-size: 1.22rem;
  font-weight: 700;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(1.22rem * 1.32 * 2);
}
.webinar-subtitle {
  margin-top: 2px;
  font-size: 1rem;
  line-height: 1.55;
  color: var(--zebu-text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(1rem * 1.55 * 3);
}

.webinar-meta-row {
  margin-top: auto;
  padding-top: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 0.95rem;
  color: var(--zebu-text-muted);
  font-weight: 500;
}
.webinar-meta-row .meta-item { display: inline-flex; align-items: center; gap: 4px; }
.webinar-meta-row .v-icon { color: var(--zebu-primary); }
.webinar-meta-row .dot { color: var(--zebu-text-disabled); margin: 0 2px; }

.webinar-foot {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-top: 4px;
}
.webinar-price {
  font-size: 1.4rem;
  font-weight: 700;
  color: #0BA85F;
  letter-spacing: -0.02em;
}
.webinar-price--paid { color: #000; }

@media (max-width: 960px) {
  .webinars-list { grid-template-columns: 1fr; }
  .webinar-card { grid-template-columns: 180px 1fr; }
}
@media (max-width: 700px) {
  .webinars-list { grid-template-columns: 1fr; gap: 14px; }
  .webinar-card { grid-template-columns: 1fr; }
  .webinar-card__media { min-height: 160px; }
  .webinar-card__img { position: relative; }
  .webinar-card__content { padding: 18px 20px; }
}
@media (max-width: 960px) {
  .webinar-card__content { min-height: 0; }
  .webinar-title,
  .webinar-subtitle {
    -webkit-line-clamp: unset;
    line-clamp: unset;
    overflow: visible;
    display: block;
    min-height: 0;
  }
  .webinars-shell { padding-inline: 0; }
  .webinars-card { width: 100%; border-radius: 0; padding: 28px 14px 32px; }
  .webinars-card .webinars-list { margin-top: 18px; }
  .webinars-carousel { padding-inline: 0; }
  .webinars-nav { display: none !important; }
  .webinars-list {
    flex-direction: column;
    overflow-x: visible;
    gap: 16px;
    padding: 0;
    margin-inline: 0;
    scroll-snap-type: none;
  }
  .webinars-list > .webinar-card {
    flex: 0 0 auto;
    width: 100%;
    grid-template-columns: 1fr;
    border-radius: 16px;
  }
  .webinar-card__media {
    min-height: 0;
    aspect-ratio: 5 / 3;
    background: transparent;
    padding: 0;
  }
  .webinar-card__img {
    position: relative;
    inset: auto;
    width: 100%;
    height: 100%;
    border-radius: 0;
    object-position: center 25%;
  }
  .webinar-card__date { top: 10px; left: 10px; padding: 4px 9px; }
  .webinar-card__date strong,
  .webinar-card__date span { font-size: 13px; }
  .webinar-card__content { padding: 16px 18px 18px; gap: 6px; }
  .webinar-kind { font-size: 15px; }
  .webinar-title { font-size: 20px; line-height: 1.3; }
  .webinar-subtitle { font-size: 17px; line-height: 1.5; }
  .webinar-meta-row { margin-top: 4px !important; font-size: 15px; padding-top: 0; }
  .webinar-foot { padding-top: 4px; margin-top: 0; }
  .webinar-price { font-size: 22px; }
  .view-all-link { font-size: 16px; }
  .webinars-header .section-head { margin-bottom: 8px; }
  .webinars-header :deep(.zebu-heading) { margin-bottom: 8px; }
  .webinars-header :deep(.zebu-subheading) { margin-bottom: 4px; }
  .webinars-header :deep(.zebu-eyebrow) { margin-bottom: 4px; }
  .view-all-row { margin: 4px 0 8px; }
}
@media (max-width: 600px) {
  .webinar-title { font-size: 19px; }
  .webinar-subtitle { font-size: 16px; }
  .webinar-kind { font-size: 14px; }
  .webinar-meta-row { font-size: 14px; }
  .webinar-price { font-size: 20px; }
}
@media (min-width: 601px) and (max-width: 960px) {
  .webinars-card { padding: 32px 20px 36px; }
  .webinars-list {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 18px;
  }
  .webinars-list > .webinar-card {
    width: calc((100% - 18px) / 2);
  }
}

.zebu-heading{
  max-width: 21ch;
}
</style>
