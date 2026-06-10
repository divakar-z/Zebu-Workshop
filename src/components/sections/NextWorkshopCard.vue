<script setup>
import { computed } from 'vue'
import { useRegisterDialog } from '@/composables/useRegisterDialog'

const { open: openRegister } = useRegisterDialog()

const props = defineProps({
  workshop: { type: Object, required: true },
  seatsTaken: { type: Number, default: 26 },
  seatsTotal: { type: Number, default: 36 },
})

const seatsPct = computed(() =>
  Math.round((props.seatsTaken / Math.max(props.seatsTotal, 1)) * 100)
)

const illustrations = import.meta.glob('@/assets/*.png', { eager: true, import: 'default' })
const heroImage = computed(() => {
  const name = props.workshop?.image
  if (!name) return null
  const match = Object.entries(illustrations).find(([path]) => path.endsWith('/' + name))
  return match ? match[1] : null
})

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    weekday: 'short',
  })
}
</script>

<template>
  <div class="next-card-wrap">
    <div class="next-card-halo" aria-hidden="true"></div>

    <v-card class="next-card">
      <div v-if="heroImage" class="next-card__hero">
        <img :src="heroImage" :alt="workshop.title" class="next-card__hero-img" />
        <div class="next-card__hero-overlay" aria-hidden="true"></div>
        <span class="next-card__hero-badge">
          <span class="zebu-dot next-card__dot"></span>
          Live · Next session
        </span>
        <span v-if="workshop.dateLabel" class="next-card__hero-date">{{ workshop.dateLabel }}</span>
      </div>

      <div class="next-card__body">
        <div class="next-card__eyebrow">
          <span class="zebu-dot next-card__dot"></span>
          Next live workshop
        </div>
        <h3 class="next-card__title">{{ workshop.title }}</h3>

        <ul class="next-meta">
          <li>
            <span>{{ formatDate(workshop.date) }} · {{ workshop.time }}</span>
          </li>
          <li>
            <span>{{ workshop.format }}</span>
          </li>
          <li>
            <span>{{ workshop.duration }} · Recording included</span>
          </li>
        </ul>

        <hr class="zebu-divider-x" />
        <v-btn
          class="zebu-pill next-card__cta"
          color="primary"
          block
          size="large"
          :href="workshop.registrationUrl && workshop.registrationUrl !== '#register' ? workshop.registrationUrl : undefined"
          @click="(!workshop.registrationUrl || workshop.registrationUrl === '#register') && openRegister(workshop.id)"
        >
          Reserve my seat ₹{{ workshop.price.toLocaleString('en-IN') }}
        </v-btn>
      </div>
    </v-card>
  </div>
</template>

<style scoped>
.next-card-wrap {
  position: relative;
  width: 100%;
  max-width: 460px;
  margin-inline: auto;
}

.next-card-halo {
  position: absolute;
  inset: -80px -60px -100px -60px;
  border-radius: 50%;
  background:
    radial-gradient(ellipse 55% 45% at 25% 60%, rgba(0, 20, 60, 0.70), transparent 65%),
    radial-gradient(ellipse 50% 45% at 75% 70%, rgba(0, 31, 87, 0.65), transparent 65%),
    radial-gradient(ellipse 50% 45% at 50% 95%, rgba(0, 10, 35, 0.75), transparent 70%),
    radial-gradient(ellipse 40% 35% at 85% 25%, rgba(0, 40, 100, 0.55), transparent 70%);
  filter: blur(40px);
  z-index: 0;
  animation: next-halo-pulse 6s ease-in-out infinite;
  pointer-events: none;
}
@keyframes next-halo-pulse {
  0%, 100% { opacity: 0.75; transform: scale(1);    }
  50%      { opacity: 1;    transform: scale(1.05); }
}

.next-card {
  position: relative;
  z-index: 1;
  padding: 0;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--zebu-border) !important;
  border-radius: 10px !important;
  box-shadow: none !important;
}

/* Ticker header */
.next-card__ticker {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px 10px;
  border-bottom: 1px solid var(--zebu-border);
  font-feature-settings: 'tnum';
  flex-wrap: wrap;
}
.ticker-label {
  font-weight: 700;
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
  margin-right: 4px;
}
.ticker-delta {
  color: var(--zebu-success-alt);
  font-weight: 700;
  font-size: 0.78rem;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  background: rgba(20, 133, 100, 0.10);
  padding: 2px 7px;
  border-radius: 999px;
  white-space: nowrap;
}

/* Chart */
.next-card__chart {
  position: relative;
  height: 88px;
  background: linear-gradient(180deg, #FFFFFF 0%, var(--zebu-surface-card) 100%);
  border-bottom: 1px solid var(--zebu-border);
}
.next-card__chart svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.next-chart__line {
  stroke-dasharray: 620;
  stroke-dashoffset: 620;
  animation: zebu-draw 1.6s cubic-bezier(0.2, 0.7, 0.2, 1) 350ms forwards;
}
.next-chart__area {
  opacity: 0;
  animation: zebu-fade-up 900ms ease-out 900ms forwards;
}
.next-chart__dot {
  opacity: 0;
  animation: zebu-fade-up 400ms ease-out 1700ms forwards;
}
.next-chart__pulse {
  opacity: 0;
  transform-origin: 280px 18px;
  animation: zebu-fade-up 400ms ease-out 1700ms forwards,
             next-dot-pulse 1.8s ease-out 1900ms infinite;
}
@keyframes next-dot-pulse {
  0%   { transform: scale(1);   opacity: 0.55; }
  100% { transform: scale(3.2); opacity: 0;    }
}

/* Body */
.next-card__body {
  padding: clamp(18px, 2.2vw, 24px);
}

.next-card__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}

.next-card__dot {
  background: var(--zebu-success) !important;
  animation: zebu-pulse-dot 1.8s ease-out infinite;
}

.next-card__title {
  margin-top: 10px;
  font-size: clamp(1rem, 1.1vw, 1.15rem);
  font-weight: 700;
  line-height: 1.32;
  color: var(--zebu-dark);
  letter-spacing: -0.015em;
  font-family: var(--zebu-font);
}

.next-meta {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  color: var(--zebu-text-muted);
  font-size: 0.88rem;
}
.next-meta li {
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
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
  margin-bottom: 8px;
}

.next-progress {
  height: 5px;
  width: 100%;
  background: rgba(14, 27, 51, 0.08);
  border-radius: 999px;
  overflow: hidden;
}
.next-progress__fill {
  height: 100%;
  background: linear-gradient(90deg, #6EA0FF 0%, var(--zebu-primary) 100%);
  border-radius: 999px;
  transition: width 600ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

.next-card__cta { margin-top: 20px;font-weight: 70 !important; }

.next-card__hero {
  position: relative;
  height: 180px;
  overflow: hidden;
  background: linear-gradient(135deg, #003F9E 0%, #0057D8 100%);
}
.next-card__hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 25%;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.next-card:hover .next-card__hero-img { transform: scale(1.04); }
.next-card__hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(0, 31, 87, 0.15) 0%, rgba(0, 31, 87, 0.55) 100%),
    radial-gradient(ellipse 60% 80% at 20% 100%, rgba(0, 87, 216, 0.35), transparent 70%);
  pointer-events: none;
}
.next-card__hero-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border-radius: 999px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--zebu-dark);
  box-shadow: 0 4px 12px rgba(0, 31, 87, 0.18);
}
.next-card__hero-date {
  position: absolute;
  bottom: 14px;
  left: 14px;
  padding: 6px 12px;
  background: var(--zebu-accent-yellow, #ffd54a);
  color: #1A1A1A;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
}
.next-card__hero + .next-card__ticker { border-top: 0; }

@media (max-width: 600px) {
  .next-card__hero { display: none; }
}

@media (max-width: 600px) {
  .next-card-halo { inset: -14px; }
  .next-card__ticker { padding: 10px 14px 8px; }
  .next-card__chart { height: 72px; }
}

@media (prefers-reduced-motion: reduce) {
  .next-chart__line,
  .next-chart__area,
  .next-chart__dot,
  .next-chart__pulse,
  .next-card-halo,
  .next-card__dot {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .next-chart__line { stroke-dashoffset: 0 !important; }
}
</style>
