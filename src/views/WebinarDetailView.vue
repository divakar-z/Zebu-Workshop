<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useContentStore } from '@/stores/content'
import { useRegisterDialog } from '@/composables/useRegisterDialog'

const SELECTED_KEY = 'zebu:selectedWorkshop'

const route = useRoute()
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

const webinar = computed(() => {
  const fromStore = (content.webinars || []).find(w => w.id === route.params.id)
  return fromStore || cached.value
})

watch(webinar, (w) => {
  if (!w) return
  try { localStorage.setItem(SELECTED_KEY, JSON.stringify(w)) } catch (e) { /* ignore */ }
})

function handleJoin() {
  const w = webinar.value
  const zoom = w?.zoomUrl
    || (w?.registrationUrl && w.registrationUrl !== '#register' ? w.registrationUrl : null)
  if (zoom) {
    window.open(zoom, '_blank', 'noopener')
    return
  }
  openRegister(w?.id || null)
}

function parseDate(label = '') {
  const parts = label.split('·').map(s => s.trim())
  const [day, month] = (parts[0] || '').split(' ')
  return { day: day || '', month: month || '' }
}

const mentorInitials = computed(() => {
  const m = webinar.value?.mentor || ''
  return m.split(/\s+/).map(s => s[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
})

const assetUrls = import.meta.glob('@/assets/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
function resolveImage(name) {
  if (!name) return ''
  const match = Object.entries(assetUrls).find(([k]) => k.endsWith(`/${name}`))
  return match ? match[1] : ''
}

const learnPoints = computed(() => {
  const w = webinar.value
  if (!w) return []
  return Array.isArray(w.highlights) ? w.highlights.slice(0, 6) : []
})

const mentorYears = computed(() => {
  const m = webinar.value?.mentorRole || ''
  const match = m.match(/(\d+)\s*yrs?/i)
  return match ? `${match[1]}+ yrs` : null
})
const mentorTitle = computed(() => {
  const m = webinar.value?.mentorRole || ''
  return m.split('·')[0].trim()
})

const mentorBio = computed(() => {
  const w = webinar.value
  if (!w) return ''
  const lang = w.language ? ` ${w.language}.` : ''
  return `${w.mentor} runs live trades on NSE every week and teaches the same setups in this webinar. Expect plain-talk frameworks built from ${mentorYears.value || 'years of'} screen time on NIFTY, BANK NIFTY and large-cap stocks — no recycled YouTube theory, no hype calls. Sessions are recorded and shared after class.${lang}`
})

const aboutSession = computed(() => {
  const w = webinar.value
  if (!w) return ''
  return `Built for ${String(w.level || 'all').toLowerCase()} participants in Indian markets. Over ${w.duration || 'the session'}, you will walk through actual chart examples, position sizing on a real broker terminal, and the exact rules ${w.mentor} follows on live markets. Format: ${w.format || 'Live on Zoom'}.`
})
</script>

<template>
  <section class="wb">
    <v-container>
      <nav class="wb-crumb anim-fade-up" style="--anim-delay: 40ms;" aria-label="Breadcrumb">
        <router-link to="/" class="wb-crumb__link">Home</router-link>
        <span class="wb-crumb__sep">›</span>
        <router-link to="/webinars" class="wb-crumb__link">Webinars</router-link>
        <span class="wb-crumb__sep">›</span>
        <span class="wb-crumb__current">{{ webinar?.title || 'Webinar' }}</span>
      </nav>

      <div v-if="!webinar && content.loading" class="wb-empty">Loading webinar…</div>

      <div v-else-if="!webinar" class="wb-empty">
        <p>We couldn't find that webinar.</p>
        <router-link to="/webinars" class="wb-empty__back">← Back to all webinars</router-link>
      </div>

      <template v-else>
        <!-- HERO -->
        <header class="wb-hero anim-fade-up" style="--anim-delay: 120ms;">
          <div class="wb-hero__glow" aria-hidden="true"></div>
          <div class="wb-hero__content">
            <div class="wb-hero__tags anim-fade-up" style="--anim-delay: 200ms;">
              <span class="wb-tag wb-tag--free">Free Webinar</span>
              <span class="wb-tag wb-tag--live">
                <span class="wb-live-dot" aria-hidden="true"></span> Live
              </span>
              <span v-if="webinar.category" class="wb-tag wb-tag--cat">{{ webinar.category }}</span>
            </div>

            <h1 class="wb-hero__title anim-fade-up" style="--anim-delay: 260ms;">{{ webinar.title }}</h1>
            <p class="wb-hero__lede anim-fade-up" style="--anim-delay: 320ms;">{{ webinar.description }}</p>

            <div class="wb-mentor anim-fade-up" style="--anim-delay: 380ms;">
              <div class="wb-mentor__avatar">{{ mentorInitials }}</div>
              <div class="wb-mentor__meta">
                <span class="wb-mentor__name">{{ webinar.mentor }}</span>
                <span v-if="webinar.mentorRole" class="wb-mentor__role">{{ webinar.mentorRole }}</span>
              </div>
            </div>
          </div>

          <div class="wb-hero__deco anim-fade-up" style="--anim-delay: 320ms;">
            <div class="wb-hero__image" :class="{ 'wb-hero__image--fallback': !resolveImage(webinar.image) }">
              <img
                v-if="resolveImage(webinar.image)"
                :src="resolveImage(webinar.image)"
                :alt="webinar.title"
              />
              <span v-else class="wb-hero__image-initials">{{ mentorInitials }}</span>
            </div>
          </div>

          <div class="wb-hero__date-badge anim-fade-up" style="--anim-delay: 360ms;" aria-hidden="true">
            <span class="wb-hero__month">{{ parseDate(webinar.dateLabel).month }}</span>
            <span class="wb-hero__day">{{ parseDate(webinar.dateLabel).day }}</span>
            <span v-if="webinar.time" class="wb-hero__time">{{ webinar.time }}</span>
          </div>
        </header>

        <!-- MAIN GRID -->
        <div class="wb-grid">
          <div class="wb-main">
            <section class="wb-block anim-fade-up" style="--anim-delay: 400ms;">
              <h2 class="wb-block__title">Session details</h2>
              <div class="wb-facts">
                <div class="wb-fact">
                  <span class="wb-fact__label">Date</span>
                  <span class="wb-fact__value">{{ webinar.dateLabel }}</span>
                </div>
                <div v-if="webinar.time" class="wb-fact">
                  <span class="wb-fact__label">Time</span>
                  <span class="wb-fact__value">{{ webinar.time }}</span>
                </div>
                <div class="wb-fact">
                  <span class="wb-fact__label">Duration</span>
                  <span class="wb-fact__value">{{ webinar.duration }}</span>
                </div>
                <div class="wb-fact">
                  <span class="wb-fact__label">Format</span>
                  <span class="wb-fact__value">{{ webinar.format || 'Live on Zoom' }}</span>
                </div>
                <div v-if="webinar.level" class="wb-fact">
                  <span class="wb-fact__label">Level</span>
                  <span class="wb-fact__value">{{ webinar.level }}</span>
                </div>
                <div class="wb-fact">
                  <span class="wb-fact__label">Cost</span>
                  <span class="wb-fact__value">Free</span>
                </div>
              </div>
            </section>

            <section v-if="learnPoints.length" class="wb-block anim-fade-up" style="--anim-delay: 420ms;">
              <h2 class="wb-block__title">What's inside this webinar</h2>
              <ul class="wb-learn">
                <li v-for="(point, i) in learnPoints" :key="i" class="wb-learn__item">
                  <span class="wb-learn__num">{{ String(i + 1).padStart(2, '0') }}</span>
                  <span class="wb-learn__text">{{ point }}</span>
                </li>
              </ul>
            </section>

            <section class="wb-block anim-fade-up" style="--anim-delay: 460ms;">
              <h2 class="wb-block__title">Why you should join</h2>
              <p class="wb-block__text">{{ webinar.description }}</p>
              <p class="wb-block__text wb-block__text--muted">{{ aboutSession }}</p>
            </section>

            <section class="wb-block anim-fade-up" style="--anim-delay: 500ms;">
              <h2 class="wb-block__title">Your mentor</h2>
              <div class="wb-instructor">
                <div class="wb-instructor__head">
                  <div class="wb-instructor__avatar">{{ mentorInitials }}</div>
                  <div class="wb-instructor__id">
                    <h3 class="wb-instructor__name">{{ webinar.mentor }}</h3>
                    <span v-if="mentorTitle" class="wb-instructor__role">{{ mentorTitle }}</span>
                  </div>
                </div>
                <div class="wb-instructor__chips">
                  <span v-if="mentorYears" class="wb-instructor__chip">{{ mentorYears }} on Indian markets</span>
                  <span v-if="webinar.category" class="wb-instructor__chip">{{ webinar.category }}</span>
                  <span v-if="webinar.language" class="wb-instructor__chip">{{ webinar.language }}</span>
                </div>
                <p class="wb-instructor__bio">{{ mentorBio }}</p>
              </div>
            </section>

          </div>

          <!-- STICKY JOIN -->
          <aside class="wb-side anim-fade-up" style="--anim-delay: 380ms;">
            <div class="wb-book">
              <div class="wb-book__price">
                <span class="wb-book__free">Free</span>
                <span class="wb-book__sub">Just register and grab the Zoom link.</span>
              </div>

              <button class="wb-book__cta" @click="handleJoin">
                {{ webinar.ctaLabel || 'Register & get Zoom link' }}
              </button>

              <p class="wb-book__safe">Zoom link sent over email after you register.</p>
            </div>
          </aside>
        </div>
      </template>
    </v-container>

    <!-- Mobile sticky bar -->
    <div v-if="webinar" class="wb-mobile-bar">
      <div class="wb-mobile-bar__price">
        <span class="wb-mobile-bar__free">Free</span>
        <span v-if="webinar.time" class="wb-mobile-bar__when">{{ webinar.dateLabel }} · {{ webinar.time }}</span>
      </div>
      <button class="wb-mobile-bar__cta" @click="handleJoin">
        {{ webinar.ctaLabel || 'Register' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.wb {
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

/* ---- Breadcrumb (matches /webinars listing) ---- */
.wb-crumb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1rem;
  font-weight: 70 !important;
  color: var(--zebu-text-muted);
  margin-bottom: 18px;
}
.wb-crumb__link {
  color: var(--zebu-text-muted);
  font-weight: 70 !important;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(0,0,0,0.18);
}
.wb-crumb__link:hover { color: var(--zebu-primary); }
.wb-crumb__sep {
  color: var(--zebu-text-disabled);
  font-size: 0.95rem;
  line-height: 1;
}
.wb-crumb__current {
  color: var(--zebu-text-muted);
  font-weight: 70 !important;
}

.wb-empty {
  padding: 60px 0;
  text-align: center;
  color: var(--zebu-text-muted);
}
.wb-empty__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  color: var(--zebu-primary);
  font-weight: 700;
}

/* ---- Hero ---- */
.wb-hero {
  position: relative;
  border-radius: clamp(16px, 1.8vw, 24px);
  padding: clamp(28px, 4vw, 48px);
  background: #272727;
  color: var(--zebu-text-on-dark, #fff);
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
  isolation: isolate;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 32px;
  align-items: center;
  box-shadow:
    0 1px 0 rgba(255,255,255,0.06) inset,
    0 24px 60px -24px rgba(0, 0, 0, 0.5);
}
.wb-hero__content { order: 2; }
.wb-hero__deco { order: 1; }
.wb-hero__glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 75% 60% at 80% 30%, #000 0%, transparent 78%);
  -webkit-mask-image: radial-gradient(ellipse 75% 60% at 80% 30%, #000 0%, transparent 78%);
  opacity: 0.55;
}
.wb-hero__content, .wb-hero__deco { position: relative; z-index: 1; }

.wb-hero__tags {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.wb-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  box-shadow: 0 1px 2px rgba(0,0,0,0.06);
}
.wb-tag--free {
  background: var(--zebu-accent-yellow, #ffd54a);
  color: #1A1A1A;
  border: 1px solid rgba(0,0,0,0.06);
}
.wb-tag--cat {
  background: rgba(255,255,255,0.14);
  color: #fff;
  border: 1px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(4px);
  box-shadow: none;
}
.wb-tag--live {
  background: #fff;
  color: #C73A1E;
  border: 1px solid rgba(199, 58, 30, 0.2);
}
.wb-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #C73A1E;
  box-shadow: 0 0 0 3px rgba(199, 58, 30, 0.18);
}

.wb-hero__title {
  font-family: var(--zebu-font-secondary);
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: #fff;
}
.wb-hero__lede {
  margin-top: 14px;
  font-size: 1rem;
  line-height: 1.55;
  color: rgba(255,255,255,0.82);
  max-width: 56ch;
}

.wb-mentor {
  margin-top: 24px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 6px 18px 6px 6px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.24);
  border-radius: 999px;
  backdrop-filter: blur(6px);
  box-shadow: 0 1px 0 rgba(255,255,255,0.15) inset;
}
.wb-mentor__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-image: linear-gradient(135deg, #FFE27A 0%, #FFB94A 100%);
  color: var(--zebu-primary-dark, #003F9E);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.86rem;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 10px -4px rgba(0,0,0,0.35);
}
.wb-mentor__meta { display: flex; flex-direction: column; line-height: 1.2; }
.wb-mentor__name { font-size: 0.92rem; font-weight: 700; color: #fff; }
.wb-mentor__role { font-size: 0.78rem; color: rgba(255,255,255,0.72); }

.wb-hero__deco { display: flex; justify-content: flex-start; width: 100%; }
.wb-hero__image {
  position: relative;
  width: clamp(180px, 18vw, 220px);
  aspect-ratio: 4 / 5;
  border-radius: 20px;
  overflow: hidden;
  background: #fff;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow:
    0 24px 60px -28px rgba(0, 0, 0, 0.6),
    0 8px 24px -16px rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}
.wb-hero__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.wb-hero__image--fallback {
  background-image: linear-gradient(135deg, #FFE27A 0%, #FFB94A 100%);
}
.wb-hero__image-initials {
  font-family: var(--zebu-font-secondary);
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--zebu-primary-dark, #003F9E);
  letter-spacing: 0.04em;
}

.wb-hero__date-badge {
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
  box-shadow: 0 18px 40px -20px rgba(0, 0, 0, 0.5);
  min-width: 110px;
}
.wb-hero__month {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--zebu-text-muted);
  text-transform: uppercase;
}
.wb-hero__day {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  margin: 2px 0 4px;
  color: var(--zebu-text);
  font-feature-settings: 'tnum';
}
.wb-hero__time {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--zebu-text-muted);
}

/* ---- Main grid ---- */
.wb-grid {
  margin-top: 36px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 32px;
  padding-inline: 45px;
  align-items: start;
}

.wb-block + .wb-block { margin-top: 36px; }
.wb-block__title {
  font-family: var(--zebu-font-secondary);
  font-size: 1.55rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  margin-bottom: 12px;
}
.wb-block__text {
  color: var(--zebu-text-body);
  font-size: 1.2rem;
}

.wb-facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.wb-fact {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  border-radius: 12px;
  transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.wb-fact:hover {
  border-color: rgba(11, 95, 255, 0.32);
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -22px rgba(11, 31, 77, 0.4);
}
.wb-fact span { display: block; }
.wb-fact__label {
  font-size: 1rem;
  font-weight: 70;
  color: var(--zebu-text-muted);
}
.wb-fact__value {
  font-size: 1.2rem;
  font-weight: 70;
  color: var(--zebu-text);
}

/* ---- What's inside ---- */
.wb-learn {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.wb-learn__item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 18px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  border-radius: 12px;
  transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.wb-learn__item:hover {
  border-color: rgba(11, 95, 255, 0.32);
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -22px rgba(11, 31, 77, 0.4);
}
.wb-learn__num {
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
.wb-learn__text { font-size: 1rem; line-height: 1.55; color: var(--zebu-text); }

.wb-block__text--muted {
  margin-top: 12px;
  font-size: 1rem;
  color: var(--zebu-text-muted);
  line-height: 1.65;
}

/* ---- Instructor card ---- */
.wb-instructor {
  padding: 22px;
  background: #fff;
  border: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
  border-radius: 16px;
  box-shadow: 0 12px 36px -28px rgba(11, 31, 77, 0.22);
}
.wb-instructor__head { display: flex; align-items: center; gap: 16px; }
.wb-instructor__avatar {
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
.wb-instructor__id { display: flex; flex-direction: column; gap: 4px; }
.wb-instructor__chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.wb-instructor__chip {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  background: rgba(11, 95, 255, 0.08);
  color: var(--zebu-primary);
  font-size: 0.82rem;
  font-weight: 70;
  border-radius: 999px;
}
.wb-instructor__name {
  margin: 0;
  font-family: var(--zebu-font-secondary);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--zebu-text);
  letter-spacing: -0.01em;
}
.wb-instructor__role { font-size: 0.88rem; font-weight: 60; color: var(--zebu-text-muted); }
.wb-instructor__bio {
  font-size: 1rem;
  line-height: 1.65;
  color: var(--zebu-text-body);
  margin: 18px 0 0;
}

/* ---- Sticky join card ---- */
.wb-side { position: sticky; top: 24px; }
.wb-book {
  padding: 22px;
  background: linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 60%);
  border: 1px solid rgba(11, 95, 255, 0.22);
  border-radius: 16px;
  box-shadow: 0 18px 48px -28px rgba(11, 31, 77, 0.25);
}
.wb-book__price { margin-bottom: 16px; }
.wb-book__free {
  font-size: 1.7rem;
  font-weight: 700;
  color: #0F7A3E;
  letter-spacing: -0.02em;
}
.wb-book__sub {
  display: block;
  margin-top: 4px;
  font-size: 0.84rem;
  color: var(--zebu-text-muted);
}
.wb-book__cta {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 18px;
  background: var(--zebu-primary);
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: background 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.wb-book__cta:hover {
  background: var(--zebu-primary-dark, #003F9E);
  transform: translateY(-1px);
  box-shadow: 0 14px 28px -14px rgba(0, 63, 158, 0.5);
}

.wb-book__list {
  list-style: none;
  padding: 16px 0 4px;
  margin: 16px 0 0;
  border-top: 1px dashed var(--zebu-border, rgba(0,0,0,0.12));
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.wb-book__list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--zebu-text);
}
.wb-book__list .v-icon { color: var(--zebu-primary); }

.wb-book__safe {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  color: var(--zebu-text-muted);
}

/* ---- Mobile sticky bar ---- */
.wb-mobile-bar { display: none; }

@media (max-width: 900px) {
  .wb-hero {
    grid-template-columns: 1fr;
    padding: 28px 24px;
    gap: 22px;
  }
  .wb-hero__deco { justify-content: center; }
  .wb-hero__image { width: clamp(160px, 40vw, 220px); aspect-ratio: 4 / 5; }
  .wb-hero__date-badge {
    position: absolute;
    top: 16px;
    right: 16px;
    transform: none;
    padding: 8px 12px;
    min-width: 72px;
    border-radius: 12px;
  }
  .wb-hero__day { font-size: 1.5rem; }
  .wb-learn { grid-template-columns: 1fr; }

  .wb-grid { grid-template-columns: 1fr; gap: 24px; }
  .wb-side { position: static; }
  .wb-facts { grid-template-columns: 1fr; }
  .wb-instructor__head { gap: 14px; }
  .wb-instructor__avatar { width: 60px; height: 60px; font-size: 1rem; }

  .wb-mobile-bar {
    position: fixed;
    left: 0; right: 0; bottom: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    background: #fff;
    border-top: 1px solid var(--zebu-border, rgba(0,0,0,0.08));
    box-shadow: 0 -10px 30px -18px rgba(0,0,0,0.2);
  }
  .wb-mobile-bar__price { display: flex; flex-direction: column; line-height: 1.2; }
  .wb-mobile-bar__free { font-size: 1.1rem; font-weight: 700; color: #0F7A3E; }
  .wb-mobile-bar__when { font-size: 0.78rem; color: var(--zebu-text-muted); }
  .wb-mobile-bar__cta {
    padding: 11px 18px;
    background: var(--zebu-primary);
    color: #fff;
    font-weight: 700;
    border: none;
    border-radius: 999px;
    cursor: pointer;
  }
}

@media (max-width: 960px) {
  .wb { padding: 0 0 120px; }
  .wb :deep(.v-container) { padding-left: 0 !important; padding-right: 0 !important; max-width: 100% !important; }
  .wb-hero__deco,
  .wb-hero__date-badge { display: none !important; }
  .wb-hero {
    border-radius: 0;
    padding: clamp(24px, 6vw, 40px) clamp(18px, 5vw, 32px);
    margin-top: 0;
    gap: 18px;
  }
  .wb-grid {
    padding-inline: 16px;
    margin-top: 24px;
    gap: 24px;
  }
  .wb-crumb {
    font-size: 14px;
    flex-wrap: wrap;
    padding-inline: 16px;
    margin-bottom: 14px;
    margin-top: 4px;
  }
  .wb-hero__title { font-size: 32px; line-height: 1.15; padding-right: 90px; }
  .wb-hero__lede { font-size: 17px; line-height: 1.55; margin-top: 10px; }
  .wb-hero__tags { margin-bottom: 12px; max-width: calc(100% - 90px); }
  .wb-tag { font-size: 12px; }
  .wb-mentor { margin-top: 18px; }
  .wb-mentor__name { font-size: 15px; }
  .wb-mentor__role { font-size: 13px; }
  .wb-block__title { font-size: 22px; }
  .wb-block__text { font-size: 17px; line-height: 1.6; }
  .wb-block__text--muted { font-size: 16px; }
  .wb-fact { padding: 14px 16px; }
  .wb-fact__label { font-size: 14px; }
  .wb-fact__value { font-size: 16px; }
  .wb-learn__num { font-size: 16px; }
  .wb-learn__text { font-size: 16px; line-height: 1.55; }
  .wb-instructor { padding: 18px; border-radius: 14px; }
  .wb-instructor__name { font-size: 19px; }
  .wb-instructor__role { font-size: 14px; }
  .wb-instructor__chip { font-size: 13px; }
  .wb-instructor__bio { font-size: 16px; line-height: 1.6; margin-top: 14px; }
  .wb-book__now, .wb-book__free { font-size: 26px; }
  .wb-book__was { font-size: 15px; }
  .wb-book__off { font-size: 13px; }
  .wb-book__sub { font-size: 14px; }
  .wb-book__cta { font-size: 16px; }
  .wb-book__safe { font-size: 13px; }
  .wb-mobile-bar__now, .wb-mobile-bar__free { font-size: 18px; }
  .wb-mobile-bar__was { font-size: 13px; }
  .wb-mobile-bar__cta { font-size: 15px; }
}

@media (max-width: 600px) {
  .wb-hero__title { font-size: 28px; padding-right: 80px; }
  .wb-hero__lede { font-size: 16px; }
  .wb-block__title { font-size: 20px; }
  .wb-block__text { font-size: 16px; }
  .wb-block__text--muted { font-size: 15px; }
  .wb-fact__label { font-size: 13px; }
  .wb-fact__value { font-size: 15px; }
  .wb-learn__text { font-size: 15px; }
  .wb-instructor__name { font-size: 18px; }
  .wb-instructor__bio { font-size: 15px; }
  .wb-crumb { font-size: 13px; }
}

@media (max-width: 480px) {
  .wb-hero { padding: 22px 16px; gap: 16px; }
  .wb-hero__deco { justify-content: center; }
  .wb-hero__image { width: clamp(150px, 52vw, 200px); }
  .wb-hero__date-badge {
    top: 12px;
    right: 12px;
    padding: 8px 10px;
    min-width: 64px;
    border-radius: 10px;
  }
  .wb-hero__day { font-size: 1.25rem; margin: 0; }
  .wb-hero__month { font-size: 0.6rem; }
  .wb-hero__time { font-size: 0.62rem; margin-top: 2px; }
  .wb-hero__title { padding-right: 80px; }
  .wb-hero__tags { max-width: calc(100% - 80px); }
  .wb-grid { padding-inline: 14px; }
  .wb-crumb { padding-inline: 14px; font-size: 0.82rem; }
  .wb-hero__image-initials { font-size: 1.8rem; }
}
</style>
