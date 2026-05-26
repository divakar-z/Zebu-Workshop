<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const hero = computed(() => content.site?.hero)
const stats = computed(() => content.site?.trustStats || [])
const next = computed(() => content.workshops?.[0])

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', weekday: 'short' })
}

const seatsTaken = 26
const seatsTotal = 36
const seatsPct = computed(() => Math.round((seatsTaken / seatsTotal) * 100))

const candles = [
  { x: 30,  bodyTop: 110, bodyH: 38, wickTop: 95,  wickBot: 158, up: true },
  { x: 60,  bodyTop: 90,  bodyH: 28, wickTop: 80,  wickBot: 130, up: false },
  { x: 90,  bodyTop: 100, bodyH: 46, wickTop: 88,  wickBot: 160, up: true },
  { x: 120, bodyTop: 78,  bodyH: 34, wickTop: 68,  wickBot: 124, up: true },
  { x: 150, bodyTop: 92,  bodyH: 22, wickTop: 82,  wickBot: 122, up: false },
  { x: 180, bodyTop: 70,  bodyH: 40, wickTop: 60,  wickBot: 120, up: true },
  { x: 210, bodyTop: 60,  bodyH: 30, wickTop: 50,  wickBot: 102, up: true },
  { x: 240, bodyTop: 82,  bodyH: 26, wickTop: 72,  wickBot: 116, up: false },
  { x: 270, bodyTop: 56,  bodyH: 36, wickTop: 46,  wickBot: 104, up: true },
  { x: 300, bodyTop: 44,  bodyH: 28, wickTop: 36,  wickBot: 84,  up: true },
]
</script>

<template>
  <section class="zebu-section hero">
    <div class="hero-bg" aria-hidden="true">
      <svg class="hero-bg-candles" viewBox="0 0 340 200" preserveAspectRatio="xMidYMax meet">
        <g
          v-for="(c, i) in candles"
          :key="i"
          :class="['bg-candle', c.up ? 'is-up' : 'is-down']"
          :style="`--c-delay: ${i * 90}ms;`"
        >
          <line :x1="c.x" :x2="c.x" :y1="c.wickTop" :y2="c.wickBot" stroke-width="1" />
          <rect :x="c.x - 4.5" :y="c.bodyTop" width="9" :height="c.bodyH" rx="1.2" />
        </g>
      </svg>
    </div>

    <v-container class="hero-container">
      <v-row align="start">
        <v-col cols="12" md="7">
          <div v-if="hero">
            <span class="hero-badge anim-fade-up" style="--anim-delay: 0ms;">
              <span class="hero-live-dot" aria-hidden="true"></span>
              {{ hero.badge }}
            </span>
            <h1 class="hero-title anim-fade-up" style="--anim-delay: 80ms;">{{ hero.title }}</h1>
            <p class="hero-subtitle anim-fade-up" style="--anim-delay: 160ms;">{{ hero.subtitle }}</p>
            <div class="hero-actions anim-fade-up" style="--anim-delay: 240ms;">
              <v-btn class="zebu-pill" size="large" color="primary" :href="hero.primaryCta.href" append-icon="mdi-arrow-right">
                {{ hero.primaryCta.label }}
              </v-btn>
              <v-btn class="zebu-pill hero-secondary" size="large" variant="outlined" :href="hero.secondaryCta.href">
                {{ hero.secondaryCta.label }}
              </v-btn>
            </div>

            <div v-if="stats.length" class="hero-stats anim-fade-up" style="--anim-delay: 320ms;">
              <div v-for="(s, i) in stats" :key="i" class="hero-stat">
                <div class="hero-stat__value">{{ s.value }}</div>
                <div class="hero-stat__label">{{ s.label }}</div>
              </div>
            </div>
          </div>
        </v-col>

        <v-col cols="12" md="5">
          <div class="hero-card-wrap anim-fade-up" style="--anim-delay: 280ms;">
            <span class="hero-card-halo" aria-hidden="true"></span>
            <v-card v-if="next" class="hero-card">
              <header class="hero-chart__header">
                <span class="ticker-label">NIFTY 50</span>
                <span class="ticker-value">22,438.20</span>
                <span class="ticker-delta">
                  <v-icon size="12">mdi-arrow-top-right</v-icon>+0.42%
                </span>
              </header>

              <div class="hero-chart" aria-hidden="true">
                <svg viewBox="0 0 280 80" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="zebuChartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#0B5FFF" stop-opacity="0.22" />
                      <stop offset="100%" stop-color="#0B5FFF" stop-opacity="0" />
                    </linearGradient>
                    <linearGradient id="zebuChartStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#6EA0FF" />
                      <stop offset="60%" stop-color="#0B5FFF" />
                      <stop offset="100%" stop-color="#1E40AF" />
                    </linearGradient>
                  </defs>
                  <path
                    class="hero-chart__area"
                    d="M0,58 L20,52 L40,56 L60,44 L80,48 L100,38 L120,42 L140,30 L160,34 L180,24 L200,28 L220,18 L240,22 L260,14 L280,18 L280,80 L0,80 Z"
                    fill="url(#zebuChartFill)"
                  />
                  <path
                    class="hero-chart__line"
                    d="M0,58 L20,52 L40,56 L60,44 L80,48 L100,38 L120,42 L140,30 L160,34 L180,24 L200,28 L220,18 L240,22 L260,14 L280,18"
                    fill="none"
                    stroke="url(#zebuChartStroke)"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle class="hero-chart__dot" cx="280" cy="18" r="3.2" fill="#0B5FFF" />
                  <circle class="hero-chart__pulse" cx="280" cy="18" r="3.2" fill="#0B5FFF" />
                </svg>
              </div>

              <div class="hero-card__body">
                <div class="hero-card__eyebrow">
                  <span class="zebu-dot" style="background: #16A34A;"></span>
                  Next live workshop
                </div>
                <h3 class="hero-card__title">{{ next.title }}</h3>

                <ul class="hero-meta">
                  <li><v-icon size="16">mdi-calendar-blank-outline</v-icon><span>{{ formatDate(next.date) }} · {{ next.time }}</span></li>
                  <li><v-icon size="16">mdi-map-marker-outline</v-icon><span>{{ next.format }}</span></li>
                  <li><v-icon size="16">mdi-clock-outline</v-icon><span>{{ next.duration }} · Recording included</span></li>
                </ul>

                <hr class="zebu-divider-x" />

                <div class="seats-row">
                  <span>Seats</span>
                  <span>{{ seatsTaken }} of {{ seatsTotal }} taken</span>
                </div>
                <div class="hero-progress">
                  <div class="hero-progress__fill" :style="{ width: seatsPct + '%' }"></div>
                </div>

                <v-btn class="zebu-pill hero-card__cta" color="primary" block size="large" :href="next.registrationUrl">
                  Reserve my seat — ₹{{ next.price.toLocaleString('en-IN') }}
                </v-btn>
              </div>
            </v-card>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.hero {
  padding-block: clamp(40px, 5.2vw, 96px);
  color: var(--zebu-text);
  overflow: hidden;
  position: relative;
  background:
    radial-gradient(ellipse 720px 520px at 95% 0%, rgba(11, 95, 255, 0.10) 0%, transparent 55%),
    radial-gradient(ellipse 520px 320px at 0% 100%, rgba(59, 130, 246, 0.06) 0%, transparent 55%),
    linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 100%);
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
  opacity: 0.55;
  mask-image: linear-gradient(180deg, transparent 0%, #000 60%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 60%, transparent 100%);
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
.bg-candle.is-up   line { stroke: rgba(11, 95, 255, 0.55); }
.bg-candle.is-up   rect { fill: rgba(11, 95, 255, 0.30); stroke: rgba(11, 95, 255, 0.55); stroke-width: 0.7; }
.bg-candle.is-down line { stroke: rgba(110, 160, 255, 0.55); }
.bg-candle.is-down rect { fill: rgba(110, 160, 255, 0.22); stroke: rgba(110, 160, 255, 0.55); stroke-width: 0.7; }

@keyframes zebu-candle-rise {
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 960px) {
  .hero-bg { opacity: 0.35; }
}

.hero-container { position: relative; z-index: 1; }

/* ---- Hero left content ---- */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(22, 163, 74, 0.08);
  border-radius: 9px;
  color: #0F7A3E;
  font-size: 0.72rem;
  font-weight: 600;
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
  font-size: clamp(1.7rem, 2.6vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.06;
  background: linear-gradient(180deg, #0B1F4D 0%, #13265C 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  max-width: 16ch;
  margin: 0;
}

.hero-subtitle {
  margin-top: 22px;
  font-size: clamp(0.92rem, 0.95vw, 1.08rem);
  line-height: 1.65;
  color: var(--zebu-text-muted);
  max-width: 54ch;
}

.hero-actions {
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.hero-secondary {
  color: var(--zebu-text) !important;
  border-color: var(--zebu-border) !important;
}

.hero-stats {
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--zebu-border);
}
@media (max-width: 600px) {
  .hero-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
}
.hero-stat__value {
  font-size: clamp(1.2rem, 1.5vw, 1.7rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--zebu-dark);
  font-feature-settings: 'tnum';
}
.hero-stat__label {
  margin-top: 4px;
  font-size: 0.78rem;
  color: var(--zebu-text-muted);
  letter-spacing: 0.02em;
}

/* ---- Hero card + halo ---- */
.hero-card-wrap {
  position: relative;
}
.hero-card-halo {
  position: absolute;
  inset: -24px;
  border-radius: 28px;
  background:
    radial-gradient(ellipse 60% 60% at 50% 30%, rgba(11, 95, 255, 0.22), transparent 70%),
    radial-gradient(ellipse 50% 50% at 70% 80%, rgba(110, 160, 255, 0.20), transparent 70%);
  z-index: 0;
  animation: zebu-halo-pulse 5s ease-in-out infinite;
}
@keyframes zebu-halo-pulse {
  0%, 100% { opacity: 0.55; transform: scale(1);    }
  50%      { opacity: 0.85; transform: scale(1.03); }
}

.hero-card {
  position: relative;
  z-index: 1;
  padding: 0;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--zebu-border) !important;
  border-radius: var(--zebu-radius-lg) !important;
  box-shadow: 0 14px 40px rgba(11, 16, 32, 0.08), 0 2px 6px rgba(11, 16, 32, 0.04) !important;
}

/* ---- Chart card: header (ticker) + viz (chart) ---- */
.hero-chart__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px 10px;
  background: linear-gradient(180deg, #F2F6FF 0%, #FFFFFF 100%);
  border-bottom: 1px solid var(--zebu-border);
  font-feature-settings: 'tnum';
}
.ticker-label {
  font-weight: 600;
  color: var(--zebu-text-muted);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 0.65rem;
}
.ticker-value {
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--zebu-dark);
  margin-left: auto;
  margin-right: 8px;
}
.ticker-delta {
  color: #0F7A3E;
  font-weight: 700;
  font-size: 0.78rem;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  background: rgba(22, 163, 74, 0.10);
  padding: 2px 7px;
  border-radius: 999px;
  white-space: nowrap;
}

.hero-chart {
  position: relative;
  height: 88px;
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFF 100%);
  border-bottom: 1px solid var(--zebu-border);
}
.hero-chart svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Sparkline draw-in */
.hero-chart__line {
  stroke-dasharray: 620;
  stroke-dashoffset: 620;
  animation: zebu-draw 1.6s cubic-bezier(0.2, 0.7, 0.2, 1) 350ms forwards;
}
.hero-chart__area {
  opacity: 0;
  animation: zebu-fade-up 900ms ease-out 900ms forwards;
}
.hero-chart__dot {
  opacity: 0;
  animation: zebu-fade-up 400ms ease-out 1700ms forwards;
}
.hero-chart__pulse {
  opacity: 0;
  transform-origin: 280px 18px;
  animation: zebu-fade-up 400ms ease-out 1700ms forwards,
             zebu-dot-pulse 1.8s ease-out 1900ms infinite;
}
@keyframes zebu-dot-pulse {
  0%   { transform: scale(1);   opacity: 0.55; }
  100% { transform: scale(3.2); opacity: 0;    }
}

.hero-card__body { padding: 22px 24px 24px; }

.hero-card__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}

.hero-card__title {
  margin-top: 10px;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.32;
  color: var(--zebu-dark);
  letter-spacing: -0.015em;
}

.hero-meta {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  color: var(--zebu-text-muted);
  font-size: 0.88rem;
}
.hero-meta li {
  display: flex;
  align-items: center;
  gap: 10px;
}

.zebu-divider-x { margin: 20px 0 16px; }

.seats-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
  margin-bottom: 8px;
}

.hero-progress {
  height: 4px;
  width: 100%;
  background: rgba(14, 27, 51, 0.08);
  border-radius: 999px;
  overflow: hidden;
}
.hero-progress__fill {
  height: 100%;
  background: linear-gradient(90deg, #6EA0FF 0%, #0B5FFF 100%);
  border-radius: 999px;
  transition: width 600ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

.hero-card__cta { margin-top: 20px; }

@media (prefers-reduced-motion: reduce) {
  .bg-candle,
  .hero-chart__line,
  .hero-chart__area,
  .hero-chart__dot,
  .hero-chart__pulse,
  .hero-card-halo,
  .hero-live-dot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .hero-chart__line { stroke-dashoffset: 0 !important; }
}
</style>
