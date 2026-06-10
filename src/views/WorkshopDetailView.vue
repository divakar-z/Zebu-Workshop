<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content'
import { useRegisterDialog } from '@/composables/useRegisterDialog'

const SELECTED_KEY = 'zebu:selectedWorkshop'

const route = useRoute()
const router = useRouter()
const content = useContentStore()
const { open: openRegister } = useRegisterDialog()

const cached = ref(null)

function readCache() {
  try {
    const raw = localStorage.getItem(SELECTED_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && parsed.id === route.params.id ? parsed : null
  } catch (e) {
    return null
  }
}

onMounted(() => {
  cached.value = readCache()
})

const workshop = computed(() => {
  const all = [...content.workshops, ...content.webinars]
  const fromStore = all.find(w => w.id === route.params.id)
  return fromStore || cached.value
})

watch(workshop, (w) => {
  if (!w) return
  try {
    localStorage.setItem(SELECTED_KEY, JSON.stringify(w))
  } catch (e) { /* ignore */ }
})

function handleEnroll() {
  const w = workshop.value
  if (w?.registrationUrl && w.registrationUrl !== '#register') {
    window.open(w.registrationUrl, '_blank', 'noopener')
  } else {
    openRegister(w?.id || null)
  }
}

function parseDate(label = '') {
  const parts = label.split('·').map(s => s.trim())
  const [day, month] = (parts[0] || '').split(' ')
  return { day: day || '', month: month || '' }
}

const discountPct = computed(() => {
  const w = workshop.value
  if (!w || !w.originalPrice || !w.price) return null
  const pct = Math.round((1 - w.price / w.originalPrice) * 100)
  return pct > 0 ? pct : null
})

const mentorInitials = computed(() => {
  const m = workshop.value?.mentor || ''
  return m.split(/\s+/).map(s => s[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
})

const assetUrls = import.meta.glob('@/assets/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
function resolveImage(name) {
  if (!name) return ''
  const match = Object.entries(assetUrls).find(([k]) => k.endsWith(`/${name}`))
  return match ? match[1] : ''
}

const isWebinar = computed(() => workshop.value?.type === 'webinar')
const sessionWord = computed(() => (isWebinar.value ? 'webinar' : 'workshop'))

const learnPoints = computed(() => {
  const w = workshop.value
  if (!w) return []
  return Array.isArray(w.highlights) ? w.highlights.slice(0, 6) : []
})

const mentorYears = computed(() => {
  const m = workshop.value?.mentorRole || ''
  const match = m.match(/(\d+)\s*yrs?/i)
  return match ? `${match[1]}+ yrs` : null
})
const mentorTitle = computed(() => {
  const m = workshop.value?.mentorRole || ''
  return m.split('·')[0].trim()
})

const mentorBio = computed(() => {
  const w = workshop.value
  if (!w) return ''
  const lang = w.language ? ` ${w.language}.` : ''
  return `${w.mentor} runs live trades on NSE every week and teaches the same setups in this ${sessionWord.value}. Expect plain-talk frameworks built from ${mentorYears.value || 'years of'} screen time on NIFTY, BANK NIFTY and large-cap stocks — no recycled YouTube theory, no hype calls. Sessions are recorded and shared after class.${lang}`
})

const aboutSession = computed(() => {
  const w = workshop.value
  if (!w) return ''
  return `Built for ${String(w.level || '').toLowerCase()} participants in Indian markets. Over ${w.duration || 'the session'}, you will walk through actual chart examples, position sizing on a real broker terminal, and the exact rules ${w.mentor} follows on live markets. Format: ${w.format || 'Live online'}. Cohort: ${w.seats || 'limited seats'}.`
})
</script>

<template>
  <section class="wd">
    <v-container>
      <div v-if="!workshop && content.loading" class="wd-empty">Loading workshop…</div>

      <div v-else-if="!workshop" class="wd-empty">
        <p>We couldn't find that workshop.</p>
        <router-link to="/workshops" class="wd-empty__back">← Back to all workshops</router-link>
      </div>

      <template v-else>
        <nav class="wd-crumb anim-fade-up" style="--anim-delay: 40ms;" aria-label="Breadcrumb">
        <router-link to="/" class="wd-crumb__link">Home</router-link>
        <span class="wd-crumb__sep">›</span>
        <router-link to="/workshops" class="wd-crumb__link">Workshops</router-link>
        <span class="wd-crumb__sep">›</span>
        <span class="wd-crumb__current">{{ workshop?.title || 'Workshop' }}</span>
      </nav>
        <!-- HERO -->
        <header class="wd-hero anim-fade-up" style="--anim-delay: 120ms;" :class="{ 'wd-hero--free': workshop.isFree }">
          <div class="wd-hero__glow" aria-hidden="true"></div>
          <div class="wd-hero__content">
            <div class="wd-hero__tags anim-fade-up" style="--anim-delay: 200ms;">
              <span class="wd-tag wd-tag--cat" :class="{ 'wd-tag--free': workshop.isFree }">
                {{ workshop.isFree ? 'Free Event' : workshop.category }}
              </span>
              <span class="wd-tag wd-tag--level">{{ workshop.level }}</span>
            </div>

            <h1 class="wd-hero__title anim-fade-up" style="--anim-delay: 260ms;">{{ workshop.title }}</h1>
            <p class="wd-hero__lede anim-fade-up" style="--anim-delay: 320ms;">{{ workshop.description }}</p>

            <div class="wd-mentor anim-fade-up" style="--anim-delay: 380ms;">
              <div class="wd-mentor__avatar">{{ mentorInitials }}</div>
              <div class="wd-mentor__meta">
                <span class="wd-mentor__name">{{ workshop.mentor }}</span>
                <span v-if="workshop.mentorRole" class="wd-mentor__role">{{ workshop.mentorRole }}</span>
              </div>
            </div>
          </div>

          <div class="wd-hero__deco anim-fade-up" style="--anim-delay: 320ms;">
            <div class="wd-hero__image" :class="{ 'wd-hero__image--fallback': !resolveImage(workshop.image) }">
              <img
                v-if="resolveImage(workshop.image)"
                :src="resolveImage(workshop.image)"
                :alt="workshop.title"
              />
            </div>
          </div>

          <div class="wd-hero__date-badge anim-fade-up" style="--anim-delay: 360ms;" aria-hidden="true">
            <span class="wd-hero__month">{{ parseDate(workshop.dateLabel).month }}</span>
            <span class="wd-hero__day">{{ parseDate(workshop.dateLabel).day }}</span>
            <span v-if="workshop.time" class="wd-hero__time">{{ workshop.time }}</span>
          </div>
        </header>

        <!-- MAIN GRID -->
        <div class="wd-grid">
          <div class="wd-main">
            <section class="wd-block anim-fade-up" style="--anim-delay: 420ms;">
              <h2 class="wd-block__title">At a glance</h2>
              <div class="wd-facts">
                <div class="wd-fact">
                  <span class="wd-fact__label">Date</span>
                  <span class="wd-fact__value">{{ workshop.dateLabel }}</span>
                </div>
                <div v-if="workshop.time" class="wd-fact">
                  <span class="wd-fact__label">Time</span>
                  <span class="wd-fact__value">{{ workshop.time }}</span>
                </div>
                <div class="wd-fact">
                  <span class="wd-fact__label">Duration</span>
                  <span class="wd-fact__value">{{ workshop.duration }}</span>
                </div>
                <div class="wd-fact">
                  <span class="wd-fact__label">Format</span>
                  <span class="wd-fact__value">{{ workshop.format }}</span>
                </div>
                <div class="wd-fact">
                  <span class="wd-fact__label">Level</span>
                  <span class="wd-fact__value">{{ workshop.level }}</span>
                </div>
                <div v-if="workshop.seats" class="wd-fact">
                  <span class="wd-fact__label">Seats</span>
                  <span class="wd-fact__value">{{ workshop.seats }}</span>
                </div>
              </div>
            </section>

            <section v-if="learnPoints.length" class="wd-block anim-fade-up" style="--anim-delay: 440ms;">
              <h2 class="wd-block__title">What's inside this {{ sessionWord }}</h2>
              <ul class="wd-learn">
                <li v-for="(point, i) in learnPoints" :key="i" class="wd-learn__item">
                  <span class="wd-learn__num">{{ String(i + 1).padStart(2, '0') }}</span>
                  <span class="wd-learn__text">{{ point }}</span>
                </li>
              </ul>
            </section>

            <section class="wd-block anim-fade-up" style="--anim-delay: 480ms;">
              <h2 class="wd-block__title">Why you should join</h2>
              <p class="wd-block__text">{{ workshop.description }}</p>
              <p class="wd-block__text wd-block__text--muted">{{ aboutSession }}</p>
            </section>

            <section class="wd-block anim-fade-up" style="--anim-delay: 560ms;">
              <h2 class="wd-block__title">Your mentor</h2>
              <div class="wd-instructor">
                <div class="wd-instructor__head">
                  <div class="wd-instructor__avatar">{{ mentorInitials }}</div>
                  <div class="wd-instructor__id">
                    <h3 class="wd-instructor__name">{{ workshop.mentor }}</h3>
                    <span v-if="mentorTitle" class="wd-instructor__role">{{ mentorTitle }}</span>
                  </div>
                </div>
                <div class="wd-instructor__chips">
                  <span v-if="mentorYears" class="wd-instructor__chip">{{ mentorYears }} on Indian markets</span>
                  <span v-if="workshop.category" class="wd-instructor__chip">{{ workshop.category }}</span>
                  <span v-if="workshop.language" class="wd-instructor__chip">{{ workshop.language }}</span>
                </div>
                <p class="wd-instructor__bio">{{ mentorBio }}</p>
              </div>
            </section>

          </div>

          <!-- STICKY BOOKING -->
          <aside class="wd-side anim-fade-up" style="--anim-delay: 380ms;">
            <div class="wd-book">
              <div class="wd-book__price">
                <template v-if="workshop.isFree">
                  <span class="wd-book__free">Free</span>
                  <span class="wd-book__sub">Open to all · no payment needed</span>
                </template>
                <template v-else>
                  <div class="wd-book__row">
                    <span class="wd-book__now">₹{{ workshop.price.toLocaleString('en-IN') }}</span>
                    <span v-if="workshop.originalPrice" class="wd-book__was">
                      ₹{{ workshop.originalPrice.toLocaleString('en-IN') }}
                    </span>
                  </div>
                  <span v-if="discountPct" class="wd-book__off">{{ discountPct }}% off · limited time</span>
                </template>
              </div>

              <button class="wd-book__cta" @click="handleEnroll">
                {{ workshop.ctaLabel || 'Reserve seat' }}
              </button>

              <p class="wd-book__safe">100% safe & secure checkout</p>
            </div>
          </aside>
        </div>
      </template>
    </v-container>

    <!-- Mobile sticky bar -->
    <div v-if="workshop" class="wd-mobile-bar">
      <div class="wd-mobile-bar__price">
        <template v-if="workshop.isFree">
          <span class="wd-mobile-bar__free">Free</span>
        </template>
        <template v-else>
          <span class="wd-mobile-bar__now">₹{{ workshop.price.toLocaleString('en-IN') }}</span>
          <span v-if="workshop.originalPrice" class="wd-mobile-bar__was">
            ₹{{ workshop.originalPrice.toLocaleString('en-IN') }}
          </span>
        </template>
      </div>
      <button class="wd-mobile-bar__cta" @click="handleEnroll">
        {{ workshop.ctaLabel || 'Reserve seat' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.wd {
  background: var(--zebu-surface);
  min-height: 100vh;
  padding: 24px 0 120px;
}

/* Entrance animation — matches landing hero */
.anim-fade-up {
  opacity: 0;
  animation: zebu-fade-up 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: var(--anim-delay, 0ms);
}
@media (prefers-reduced-motion: reduce) {
  .anim-fade-up { animation: none !important; opacity: 1 !important; transform: none !important; }
}

/* ---- Breadcrumb (matches /workshops listing) ---- */
.wd-crumb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1rem;
  font-weight: 70 !important;
  color: var(--zebu-text-muted);
  margin-bottom: 18px;
}
.wd-crumb__link {
  color: var(--zebu-text-muted);
  font-weight: 70 !important;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(0,0,0,0.18);
}
.wd-crumb__link:hover { color: var(--zebu-primary); }
.wd-crumb__sep {
  color: var(--zebu-text-disabled);
  font-size: 0.95rem;
  line-height: 1;
}
.wd-crumb__current {
  color: var(--zebu-text-muted);
  font-weight: 70 !important;
}

.wd-empty {
  padding: 60px 0;
  text-align: center;
  color: var(--zebu-text-muted);
}
.wd-empty__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  color: var(--zebu-primary);
  font-weight: 700;
}

/* ---- Hero ---- */
.wd-hero {
  position: relative;
  border-radius: clamp(16px, 1.8vw, 24px);
  padding: clamp(28px, 4vw, 48px);
  background:
    radial-gradient(1200px 360px at 110% -10%, rgba(11, 95, 255, 0.08), transparent 60%),
    linear-gradient(135deg, #FFF8EC 0%, #FCEBC8 100%);
  color: var(--zebu-text);
  border: 1px solid rgba(0,0,0,0.05);
  overflow: hidden;
  isolation: isolate;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 32px;
  align-items: center;
  box-shadow: 0 24px 60px -32px rgba(0, 63, 158, 0.18);
}
.wd-hero__glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image:
    linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 70% 60% at 80% 30%, #000 0%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 80% 30%, #000 0%, transparent 75%);
  opacity: 0.5;
}
.wd-hero__content, .wd-hero__deco { position: relative; z-index: 1; }
.wd-hero__content { order: 2; }
.wd-hero__deco { order: 1; }
.wd-hero--free {
  background: #C9EFCD;
}

.wd-hero__tags {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.wd-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: #fff;
  color: var(--zebu-text);
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
}
.wd-tag--cat {
  color: var(--zebu-primary);
}
.wd-tag--cat::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--zebu-primary);
  box-shadow: 0 0 0 3px rgba(0, 87, 216, 0.15);
}
.wd-tag--free {
  color: #0F7A3E;
  border-color: rgba(15, 122, 62, 0.2);
}
.wd-tag--cat.wd-tag--free::before {
  background: #16A34A;
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.18);
}
.wd-tag--level {
  color: var(--zebu-text-muted);
}

.wd-hero__title {
  font-family: var(--zebu-font-secondary);
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.wd-hero__lede {
  margin-top: 14px;
  font-size: 1rem;
  line-height: 1.55;
  color: var(--zebu-text-body);
  max-width: 56ch;
}

.wd-mentor {
  margin-top: 24px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 6px 18px 6px 6px;
  background: #fff;
  border: 1px solid rgba(0,0,0,0.06);
  border-radius: 999px;
  box-shadow:
    0 1px 0 rgba(255,255,255,0.6) inset,
    0 6px 18px -10px rgba(0, 63, 158, 0.25);
}
.wd-mentor__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-image: linear-gradient(135deg, #0057D8 0%, #003F9E 100%);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.86rem;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 10px -4px rgba(0, 63, 158, 0.45);
}
.wd-mentor__meta {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.wd-mentor__name { font-size: 0.92rem; font-weight: 700; color: var(--zebu-text); }
.wd-mentor__role { font-size: 0.78rem; color: var(--zebu-text-muted); }

/* Hero image (left side, card-sized) */
.wd-hero__deco {
  display: flex;
  justify-content: flex-start;
  width: 100%;
}
.wd-hero__image {
  position: relative;
  width: clamp(180px, 18vw, 220px);
  aspect-ratio: 4 / 5;
  border-radius: 20px;
  overflow: hidden;
  background: #fff;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow:
    0 24px 60px -28px rgba(11, 31, 77, 0.35),
    0 8px 24px -16px rgba(0,0,0,0.18);
}
.wd-hero__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.wd-hero__image--fallback {
  background-image: linear-gradient(135deg, #0057D8 0%, #003F9E 100%);
}
.wd-hero__date-badge {
  position: absolute;
  right: clamp(20px, 3vw, 36px);
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 22px;
  background: #fff;
  border: 1px solid rgba(0,0,0,0.06);
  border-radius: 16px;
  box-shadow: 0 18px 40px -20px rgba(11, 31, 77, 0.25);
  min-width: 110px;
}
.wd-hero__month {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--zebu-text-muted);
  text-transform: uppercase;
}
.wd-hero__day {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  margin: 2px 0 4px;
  color: var(--zebu-text);
  font-feature-settings: 'tnum';
}
.wd-hero__time {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--zebu-text-muted);
}

/* ---- Main grid ---- */
.wd-grid {
  margin-top: 36px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 32px;
  padding-inline: 45px;
  align-items: start;
}

.wd-block + .wd-block { margin-top: 36px; }
.wd-block__title {
  font-family: var(--zebu-font-secondary);
  font-size: 1.55rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  margin-bottom: 12px;
}
.wd-block__text {
  color: var(--zebu-text-body);
  font-size: 1.2rem;
}

.wd-facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.wd-fact {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  border-radius: 12px;
  transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.wd-fact:hover {
  border-color: rgba(11, 95, 255, 0.32);
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -22px rgba(11, 31, 77, 0.4);
}
.wd-fact span { display: block; }
.wd-fact__label {
  font-size: 1rem;
  font-weight: 70;
  color: var(--zebu-text-muted);
}
.wd-fact__value {
  font-size: 1.2rem;
  font-weight: 70;
  color: var(--zebu-text);
}

/* ---- What you will learn ---- */
.wd-learn {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.wd-learn__item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 18px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  border-radius: 12px;
  transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.wd-learn__item:hover {
  border-color: rgba(11, 95, 255, 0.32);
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -22px rgba(11, 31, 77, 0.4);
}
.wd-learn__num {
  flex: 0 0 auto;
  font-family: var(--zebu-font-secondary);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--zebu-primary);
  font-feature-settings: 'tnum';
  line-height: 1.4;
  min-width: 26px;
}
.wd-learn__text {
  font-size: 1rem;
  line-height: 1.55;
  color: var(--zebu-text);
}

/* ---- About this {{ session }} ---- */
.wd-block__text--muted {
  margin-top: 12px;
  font-size: 1rem;
  color: var(--zebu-text-muted);
  line-height: 1.65;
}

/* ---- Instructor card ---- */
.wd-instructor {
  padding: 22px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  border-radius: 16px;
  box-shadow: 0 12px 36px -28px rgba(11, 31, 77, 0.22);
}
.wd-instructor__head {
  display: flex;
  align-items: center;
  gap: 16px;
}
.wd-instructor__avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-image: linear-gradient(135deg, #0057D8 0%, #003F9E 100%);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: 0.04em;
  box-shadow: 0 8px 18px -8px rgba(0, 63, 158, 0.45);
  flex: 0 0 auto;
}
.wd-instructor__id {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.wd-instructor__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.wd-instructor__chip {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  background: rgba(11, 95, 255, 0.08);
  color: var(--zebu-primary);
  font-size: 0.82rem;
  font-weight: 70;
  border-radius: 999px;
}
.wd-instructor__name {
  margin: 0;
  font-family: var(--zebu-font-secondary);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--zebu-text);
  letter-spacing: -0.01em;
}
.wd-instructor__role {
  font-size: 0.88rem;
  font-weight: 60;
  color: var(--zebu-text-muted);
}
.wd-instructor__bio {
  font-size: 1rem;
  line-height: 1.65;
  color: var(--zebu-text-body);
  margin: 18px 0 0;
}

/* ---- Booking card ---- */
.wd-side { position: sticky; top: 88px; align-self: start; }
.wd-book {
  padding: 22px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  border-radius: 16px;
  box-shadow: 0 18px 48px -28px rgba(11, 31, 77, 0.25);
}
.wd-book__price { margin-bottom: 16px; }
.wd-book__row { display: flex; align-items: baseline; gap: 10px; }
.wd-book__now {
  font-size: 1.7rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--zebu-text);
  font-feature-settings: 'tnum';
}
.wd-book__was {
  font-size: 1rem;
  color: var(--zebu-text-muted);
  text-decoration: line-through;
}
.wd-book__off {
  display: inline-block;
  margin-top: 4px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #B7410E;
}
.wd-book__free {
  font-size: 1.7rem;
  font-weight: 700;
  color: #0F7A3E;
  letter-spacing: -0.02em;
}
.wd-book__sub {
  display: block;
  margin-top: 4px;
  font-size: 0.84rem;
  color: var(--zebu-text-muted);
}
.wd-book__cta {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 18px;
  background: var(--zebu-btn-bg);
  color: var(--zebu-btn-text, #fff);
  font-weight: 700;
  font-size: 0.95rem;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: background 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.wd-book__cta:hover {
  background: #000;
  transform: translateY(-1px);
  box-shadow: 0 14px 28px -14px rgba(0,0,0,0.4);
}

.wd-book__list {
  list-style: none;
  padding: 16px 0 4px;
  margin: 16px 0 0;
  border-top: 1px dashed var(--zebu-border, rgba(0,0,0,0.12));
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.wd-book__list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--zebu-text);
}
.wd-book__list .v-icon { color: var(--zebu-primary); }

.wd-book__safe {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  color: var(--zebu-text-muted);
}

/* ---- Mobile sticky bar ---- */
.wd-mobile-bar { display: none; }

@media (max-width: 900px) {
  .wd-hero {
    grid-template-columns: 1fr;
    padding: 28px 24px;
    gap: 22px;
  }
  .wd-hero__deco { justify-content: center; }
  .wd-hero__image { width: clamp(160px, 40vw, 220px); aspect-ratio: 4 / 5; }
  .wd-hero__date-badge {
    position: absolute;
    top: 16px;
    right: 16px;
    transform: none;
    padding: 8px 12px;
    min-width: 72px;
    border-radius: 12px;
  }
  .wd-hero__day { font-size: 1.5rem; }

  .wd-grid { grid-template-columns: 1fr; gap: 24px; }
  .wd-side { position: static; }
  .wd-facts { grid-template-columns: 1fr; }
  .wd-learn { grid-template-columns: 1fr; }
  .wd-instructor__head { gap: 14px; }
  .wd-instructor__avatar { width: 60px; height: 60px; font-size: 1rem; }

  .wd-mobile-bar {
    position: fixed;
    left: 0; right: 0; bottom: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    background: #fff;
    border-top: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
    box-shadow: 0 -10px 30px -18px rgba(0,0,0,0.2);
  }
  .wd-mobile-bar__price { display: flex; align-items: baseline; gap: 8px; }
  .wd-mobile-bar__now { font-size: 1.1rem; font-weight: 700; color: var(--zebu-text); }
  .wd-mobile-bar__was { font-size: 0.84rem; color: var(--zebu-text-muted); text-decoration: line-through; }
  .wd-mobile-bar__free { font-size: 1.1rem; font-weight: 700; color: #0F7A3E; }
  .wd-mobile-bar__cta {
    padding: 11px 18px;
    background: var(--zebu-btn-bg);
    color: var(--zebu-btn-text, #fff);
    font-weight: 700;
    border: none;
    border-radius: 999px;
    cursor: pointer;
  }

  /* hide the inline booking card duplicate price button area on mobile? keep it for clarity */
}

@media (max-width: 960px) {
  .wd { padding: 0 0 120px; }
  .wd :deep(.v-container) { padding-left: 0 !important; padding-right: 0 !important; max-width: 100% !important; }
  .wd-hero__deco,
  .wd-hero__date-badge { display: none !important; }
  .wd-hero {
    border-radius: 0;
    padding: clamp(24px, 6vw, 40px) clamp(18px, 5vw, 32px);
    margin-top: 0;
    gap: 18px;
  }
  .wd-grid {
    padding-inline: 16px;
    margin-top: 24px;
    gap: 24px;
  }
  .wd-crumb {
    font-size: 14px;
    flex-wrap: wrap;
    padding-inline: 16px;
    margin-bottom: 14px;
    margin-top: 4px;
  }
  .wd-hero__title { font-size: 32px; line-height: 1.15; }
  .wd-hero__lede { font-size: 17px; line-height: 1.55; margin-top: 10px; }
  .wd-hero__tags { margin-bottom: 12px; }
  .wd-tag { font-size: 12px; }
  .wd-mentor { margin-top: 18px; }
  .wd-mentor__name { font-size: 15px; }
  .wd-mentor__role { font-size: 13px; }
  .wd-block__title { font-size: 22px; }
  .wd-block__text { font-size: 17px; line-height: 1.6; }
  .wd-block__text--muted { font-size: 16px; }
  .wd-fact { padding: 14px 16px; }
  .wd-fact__label { font-size: 14px; }
  .wd-fact__value { font-size: 16px; }
  .wd-learn__num { font-size: 16px; }
  .wd-learn__text { font-size: 16px; line-height: 1.55; }
  .wd-instructor { padding: 18px; border-radius: 14px; }
  .wd-instructor__name { font-size: 19px; }
  .wd-instructor__role { font-size: 14px; }
  .wd-instructor__chip { font-size: 13px; }
  .wd-instructor__bio { font-size: 16px; line-height: 1.6; margin-top: 14px; }
  .wd-book__now, .wd-book__free { font-size: 26px; }
  .wd-book__was { font-size: 15px; }
  .wd-book__off { font-size: 13px; }
  .wd-book__sub { font-size: 14px; }
  .wd-book__cta { font-size: 16px; }
  .wd-book__safe { font-size: 13px; }
  .wd-mobile-bar { padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); }
  .wd-mobile-bar__now, .wd-mobile-bar__free { font-size: 18px; }
  .wd-mobile-bar__was { font-size: 13px; }
  .wd-mobile-bar__cta { font-size: 15px; }
}

@media (max-width: 600px) {
  .wd-hero__title { font-size: 28px; }
  .wd-hero__lede { font-size: 16px; }
  .wd-block__title { font-size: 20px; }
  .wd-block__text { font-size: 16px; }
  .wd-block__text--muted { font-size: 15px; }
  .wd-fact__label { font-size: 13px; }
  .wd-fact__value { font-size: 15px; }
  .wd-learn__text { font-size: 15px; }
  .wd-instructor__name { font-size: 18px; }
  .wd-instructor__bio { font-size: 15px; }
  .wd-crumb { font-size: 13px; }
}

@media (max-width: 480px) {
  .wd-hero {
    padding: 22px 16px;
    gap: 16px;
  }
  .wd-hero__deco { justify-content: center; }
  .wd-hero__image { width: clamp(150px, 52vw, 200px); }
  .wd-hero__date-badge {
    top: 12px;
    right: 12px;
    padding: 8px 10px;
    min-width: 64px;
    border-radius: 10px;
  }
  .wd-hero__day { font-size: 1.25rem; margin: 0; }
  .wd-hero__month { font-size: 0.6rem; }
  .wd-hero__time { font-size: 0.62rem; margin-top: 2px; }
  .wd-grid { padding-inline: 14px; }
  .wd-crumb { padding-inline: 14px; font-size: 0.82rem; }
  .wd-mentor {
    width: 100%;
    display: flex;
    padding: 6px 14px 6px 6px;
  }
}
</style>
