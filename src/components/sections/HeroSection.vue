<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'
import { useRegisterDialog } from '@/composables/useRegisterDialog'
import NextWorkshopCard from '@/components/sections/NextWorkshopCard.vue'

const content = useContentStore()
const { open: openRegister } = useRegisterDialog()
const hero = computed(() => content.site?.hero)
const stats = computed(() => content.site?.trustStats || [])
const next = computed(() => content.workshops?.[0])

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    weekday: 'short',
  })
}

function reserveNext() {
  const url = next.value?.registrationUrl
  if (url && url !== '#register') {
    window.location.href = url
    return
  }
  openRegister()
}


</script>

<template>
  <section class="zebu-section hero-shell">
    <div class="hero">

    <v-container class="hero-container">
      <div v-if="hero" class="hero-grid">
        <div class="hero-content">
          <h1 class="hero-title anim-fade-up" style="--anim-delay: 80ms;" v-html="hero.title"></h1>
          <p v-if="hero.tagline" class="hero-tagline anim-fade-up" style="--anim-delay: 140ms;" v-html="hero.tagline"></p>
          <p class="hero-subtitle anim-fade-up" style="--anim-delay: 200ms;" v-html="hero.subtitle"></p>
          <div class="hero-actions anim-fade-up" style="--anim-delay: 240ms;">
            <v-btn
              class="zebu-pill"
              style="font-weight: 60;"
              size="large"
              color="primary"
              append-icon="mdi-arrow-right"
              :href="hero.primaryCta.href || '#upcoming'"
            >
              {{ hero.primaryCta.label }}
            </v-btn>
          </div>

          <div v-if="stats.length" class="hero-stats anim-fade-up" style="--anim-delay: 320ms;">
            <div v-for="(s, i) in stats" :key="i" class="hero-stat">
              <div class="hero-stat__value">{{ s.value }}</div>
              <div class="hero-stat__label">{{ s.label }}</div>
            </div>
          </div>
        </div>

        <div v-if="next" class="hero-side anim-fade-up" style="--anim-delay: 280ms;">
          <NextWorkshopCard :workshop="next" />
        </div>
      </div>
    </v-container>
    </div>

    <div class="hero-bottombar" aria-hidden="true">
      <div class="hero-bottombar__track">
        <span>SEBI Registered &middot; INZ000174634</span>
        <span class="bb-dot">â—</span>
        <span>10,000+ traders trained</span>
        <span class="bb-dot">â—</span>
        <span>150+ workshops delivered</span>
        <span class="bb-dot">â—</span>
        <span>4.8 / 5 average rating</span>
        <span class="bb-dot">â—</span>
        <span>Live Â· Online &amp; In-Person</span>
        <span class="bb-dot">â—</span>
        <span>SEBI Registered Â· INZ000174634</span>
        <span class="bb-dot">â—</span>
        <span>10,000+ traders trained</span>
        <span class="bb-dot">â—</span>
        <span>150+ workshops delivered</span>
        <span class="bb-dot">â—</span>
        <span>4.8 / 5 average rating</span>
        <span class="bb-dot">â—</span>
        <span>Live Â· Online &amp; In-Person</span>
        <span class="bb-dot">â—</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-shell {
  padding-top: clamp(2px, 1vw, 10px);
  padding-bottom: clamp(12px, 1vw, 24px);
  padding-inline: clamp(12px, 10vw, 24px);
  background: transparent;
}
.hero {
  padding-top: clamp(48px, 3.5vw, 96px) !important;
  padding-bottom: 0;
  margin:0 auto;
  width: 95% !important;
  color: var(--zebu-text-on-dark);
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border-radius: clamp(16px, 1.8vw, 28px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.08) inset,
    0 24px 60px -24px rgba(0, 63, 158, 0.45),
    0 8px 24px -12px rgba(0, 0, 0, 0.18);
  background-image: linear-gradient(
    to right bottom,
    #003F9E,
    #0047B1,
    #004FC4,
    #0057D8,
    #005FEC
  );
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 60% at 60% 40%, #000 0%, transparent 78%);
  -webkit-mask-image: radial-gradient(ellipse 80% 60% at 60% 40%, #000 0%, transparent 78%);
  opacity: 0.6;
  z-index: 0;
}
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 640px 380px at 100% 0%, rgba(255, 255, 255, 0.16) 0%, transparent 60%),
    radial-gradient(ellipse 420px 280px at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 60%);
  z-index: 0;
}


/* fade-up entrance for hero content */
.anim-fade-up {
  opacity: 0;
  animation: zebu-fade-up 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: var(--anim-delay, 0ms);
}

/* ---- Decorative candlestick chart background ---- */
.hero-bg {
  position: absolute;
  inset: auto 0 0 0;
  height: 60%;
  pointer-events: none;
  z-index: 0;
  opacity: 0.35;
  mask-image: linear-gradient(180deg, transparent 0%, #000 55%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 55%, transparent 100%);
}
.hero-bg-candles {
  position: absolute;
  inset: 0 0 0 auto;
  width: min(60%, 720px);
  height: 100%;
}
.bg-candle {
  opacity: 0;
  transform: translateY(8px);
  transform-origin: center;
  animation: zebu-candle-rise 600ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: var(--c-delay, 0ms);
}
.bg-candle.is-up   line { stroke: rgba(255, 255, 255, 0.55); }
.bg-candle.is-up   rect { fill: rgba(255, 255, 255, 0.18); stroke: rgba(255, 255, 255, 0.55); stroke-width: 0.7; }
.bg-candle.is-down line { stroke: rgba(255, 255, 255, 0.35); }
.bg-candle.is-down rect { fill: rgba(255, 255, 255, 0.08); stroke: rgba(255, 255, 255, 0.35); stroke-width: 0.7; }

@keyframes zebu-candle-rise {
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 960px) {
  .hero-bg { opacity: 0.35; }
}

.hero-container { position: relative; z-index: 1; }

.hero-grid {
  display: flex;
  align-items: center;
  gap: clamp(32px, 4.5vw, 72px);
  padding: clamp(32px, 4vw, 72px) 0 clamp(80px, 8vw, 140px);
}
@media (max-width: 960px) {
  .hero-grid {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
    gap: clamp(32px, 6vw, 48px);
    padding-bottom: clamp(56px, 12vw, 120px);
  }
}

.hero-content {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  padding-left: 50px;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}
.hero-content > * { width: 100%; }
.hero-content .hero-actions { justify-content: flex-start; }
.hero-content .hero-stats { width: 100%; max-width: 460px; display: flex; justify-content: space-between; }

@media (max-width: 960px) {
  .hero-content {
    align-items: center;
    text-align: center;
    padding-left: 0;
  }
  .hero-content .hero-title,
  .hero-content .hero-tagline,
  .hero-content .hero-subtitle {
    margin-left: auto;
    margin-right: auto;
  }
  .hero-content .hero-actions { justify-content: center; }
  .hero-content .hero-stats { margin-inline: auto; }
  .hero-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
}

/* ---- Next live session card (right column) ---- */
.hero-side {
  flex: 0 0 auto;
  width: clamp(380px, 42%, 520px);
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-right: 6%;
}
@media (max-width: 960px) {
  .hero-side {
    width: 100%;
    justify-content: center;
    margin-right: 0;
  }
}
.session-card {
  width: 100%;
  max-width: 560px;
  background: #ffffff;
  border: 1px solid var(--zebu-border, rgba(22, 35, 66, 0.08));
  border-radius: 15px;
  padding: clamp(22px, 2vw, 30px);
  color: var(--zebu-text);
  font-family: var(--zebu-font);
  font-size: 1rem;
  line-height: 1.5;
  margin-right: 30px;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.7) inset,
    0 2px 4px rgba(0, 31, 87, 0.06),
    0 8px 16px -6px rgba(0, 31, 87, 0.18),
    0 24px 48px -12px rgba(0, 31, 87, 0.35),
    0 40px 80px -20px rgba(0, 0, 0, 0.35);
  transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
}
.session-card:hover {
  border-color: rgba(11, 95, 255, 0.35);
  transform: translateY(-4px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.7) inset,
    0 2px 6px rgba(0, 31, 87, 0.08),
    0 12px 24px -8px rgba(0, 31, 87, 0.24),
    0 32px 60px -14px rgba(0, 31, 87, 0.45),
    0 50px 100px -22px rgba(0, 0, 0, 0.45);
}
@media (max-width: 600px) {
  .session-card { max-width: 100%; padding: 18px; border-radius: 10px; }
  .session-card:hover { transform: none; }
}
.session-card__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: .8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}
.session-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #22c55e;
  box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.2);
}
.session-card__title {
  margin: 14px 0 0;
  font-family: var(--zebu-font);
  font-size: clamp(1.15rem, 1.4vw, 1.35rem);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
}
.session-meta {
  list-style: none;
  padding: 16px 0 4px;
  margin: 16px 0 20px;
  border-top: 1px solid var(--zebu-border, rgba(22, 35, 66, 0.10));
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: var(--zebu-text);
  font-size: 1rem;
}
.session-meta li {
  display: grid;
  grid-template-columns: 84px 1fr;
  align-items: baseline;
  gap: 14px;
  text-align: left;
  line-height: 1.45;
}
.session-meta__label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}
.session-meta__value {
  font-family: var(--zebu-font);
  font-size: 1rem;
  font-weight: 500;
  color: var(--zebu-text);
}
@media (max-width: 600px) {
  .session-meta li { grid-template-columns: 72px 1fr; gap: 10px; }
}
.session-card__cta {
  font-family: var(--zebu-font);
  font-weight: 60 !important;
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 1.05rem !important;
}
.session-card :deep(.v-btn.zebu-pill) {
  background: var(--zebu-primary-dark, #003F9E) !important;
  color: #fff !important;
}

/* ---- Hero left content ---- */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(22, 163, 74, 0.10);
  border: 1px solid rgba(22, 163, 74, 0.22);
  border-radius: 4px;
  color: #0F7A3E;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 24px;
}

.hero-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #16A34A;
  animation: zebu-pulse-dot 1.8s ease-out infinite;
}

.hero-title {
  font-family: var(--zebu-font);
  font-size: clamp(1.85rem, 5.2vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.07;
  color: #fff;
  max-width: 26ch;
  margin: 0;
  padding-top: 10%;
}
.hero-title :deep(.hero-title__strike) {
  color: rgba(255, 255, 255, 0.55);
  text-decoration: line-through;
  text-decoration-thickness: 3px;
  text-decoration-color: var(--zebu-accent-yellow, #ffd54a);
  font-weight: 400;
}

.hero-tagline {
  margin-top: 18px;
  font-family: var(--zebu-font);
  font-size: clamp(1.02rem, 2.9vw, 1.7rem); /* 16.3px → 24px, matches zebu.co.in headline/title */
  font-weight: 100;
  letter-spacing: -0.005em;
  line-height: 1.33;
  color: #fff;
  max-width: 50ch;
}

.hero-subtitle {
  margin-top: 10px;
  font-size: clamp(0.92rem, 1vw, 1.2rem);
  line-height: 1.6;
  color: rgb(255, 255, 255);
  max-width: 56ch;
  letter-spacing: .10px;
  font-weight: 0;
}

.hero-actions {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.hero :deep(.v-btn.zebu-pill) {
  background: #fff !important;
  color: var(--zebu-primary-dark) !important;
}

/* ---- Hero bottom bar (marquee strip) ---- */
.hero-bottombar {
  position: relative;
  z-index: 1;
  overflow: hidden;
  width: 95%;
  margin: clamp(12px, 1.4vw, 20px) auto 0;
  border-radius: 999px;
  background-image: linear-gradient(
    to right,
    #003F9E,
    #0047B1,
    #0057D8,
    #005FEC
  );
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.10) inset,
    0 12px 30px -16px rgba(0, 63, 158, 0.45);
  padding: 14px 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: .9rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.hero-bottombar__track {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  width: max-content;
  animation: hero-bb-scroll 40s linear infinite;
  will-change: transform;
}
.hero-bottombar__track > * {
  margin-right: 28px;
}
@keyframes hero-bb-scroll {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}
.hero-bottombar:hover .hero-bottombar__track {
  animation-play-state: paused;
}
.hero-bottombar .bb-dot {
  font-size: 0.5rem;
  color: var(--zebu-accent-yellow);
  letter-spacing: 0;
}


.hero-trust-inline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--zebu-text-muted);
  font-weight: 500;
}
.hero-trust-inline__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--zebu-success);
  box-shadow: 0 0 0 4px rgba(67, 168, 51, 0.15);
}
.hero-secondary {
  color: var(--zebu-text) !important;
  border-color: var(--zebu-border) !important;
}

.hero-stats {
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  padding-top: 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}
@media (max-width: 960px) {
  .hero-bottombar { border-radius: 0; width: 100%; margin-top: 0; }
  .hero { width: 100% !important; border-radius: 0; padding-top: 36px !important; }
  .hero-shell { padding-inline: 0; padding-top: 0; padding-bottom: 0; }
  .hero-grid { padding: 8px 0 40px; gap: 28px; }
}
@media (max-width: 960px) {
  .hero-title { font-size: 40px; line-height: 1.1; }
  .hero-tagline { font-size: 20px; line-height: 1.35; }
  .hero-subtitle { font-size: 18px; line-height: 1.55; }
  .hero-stat__value { font-size: 22px; }
  .hero-stat__label { font-size: 13px; }
  .hero-bottombar { font-size: 13px; }
}
@media (max-width: 600px) {
  .hero { padding-top: 28px !important; }
  .hero-grid { padding: 4px 16px 32px; gap: 24px; }
  .hero-content { padding-bottom: 0; }
  .hero-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; max-width: 100%; padding-top: 18px; margin-top: 24px; }
  .hero-title { padding-top: 0; font-size: 32px; line-height: 1.1; }
  .hero-tagline { margin-top: 14px; font-size: 18px; line-height: 1.35; }
  .hero-subtitle { font-size: 14px; line-height: 1.55; }
  .hero-stat__value { font-size: 20px; }
  .hero-stat__label { font-size: 12px; }
  .hero-actions { margin-top: 22px; }
  .hero-bottombar { padding: 10px 0; font-size: 11px; letter-spacing: 0.06em; }
  .hero-bottombar__track > * { margin-right: 18px; }
}
.hero-stat__value {
  font-family: var(--zebu-font);
  font-size: clamp(1.25rem, 2vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #fff;
  font-feature-settings: 'tnum';
  line-height: 1.1;
}
.hero-stat__label {
  margin-top: 4px;
  font-size: .9rem;
  color: rgba(255, 255, 255, 0.72);
  letter-spacing: 0.01em;
  font-weight: 500;
}

/* ---- Hero card slot (responsive placement) ---- */
.hero-card-col {
  display: flex;
  align-items: flex-start;
  justify-content: center;
}
.hero-card-slot {
  width: 100%;
  display: flex;
  justify-content: center;
}

@media (max-width: 960px) {
  .hero-card-slot { margin-top: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .bg-candle,
  .hero-live-dot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
