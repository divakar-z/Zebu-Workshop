<script setup>
import { computed, ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content'
import { useDragScroll } from '@/composables/useDragScroll'
import img2 from '@/assets/2.png'
import img3 from '@/assets/3.png'

const cardImages = [img2, img3]

const content = useContentStore()
const router = useRouter()

const SELECTED_KEY = 'zebu:selectedWorkshop'
const filters = computed(() => content.site?.filterCategories || [])
const activeFilter = ref('All workshops')

const filtersRow = ref(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)

function updateScrollState() {
  const el = filtersRow.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 2
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 2
}

function scrollFilters(dir) {
  const el = filtersRow.value
  if (!el) return
  el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
}

onMounted(() => {
  nextTick(updateScrollState)
  window.addEventListener('resize', updateScrollState)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScrollState)
})
watch(filters, () => nextTick(updateScrollState))

const items = computed(() => {
  let list
  if (activeFilter.value === 'All workshops') list = content.workshops
  else if (activeFilter.value === 'Free events') list = content.workshops.filter(w => w.isFree)
  else list = content.workshops.filter(w => w.category === activeFilter.value)
  return list.slice(0, 6)
})

function handleCardClick(w) {
  try {
    localStorage.setItem(SELECTED_KEY, JSON.stringify(w))
  } catch (e) {
    // localStorage unavailable — detail view falls back to store lookup
  }
  router.push({ name: 'workshop-detail', params: { id: w.id } })
}

function parseDate(label = '') {
  const parts = label.split('·').map(s => s.trim())
  const [day, month] = (parts[0] || '').split(' ')
  return { day: day || '', month: month || '', suffix: parts[1] || '' }
}

const assetUrls = import.meta.glob('@/assets/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
function resolveImage(name) {
  if (!name) return ''
  const match = Object.entries(assetUrls).find(([k]) => k.endsWith(`/${name}`))
  return match ? match[1] : ''
}

const workshopsTrack = ref(null)
const { scrollByCards: scrollByCardsRaw } = useDragScroll(workshopsTrack)
const scrollByCards = (dir) => scrollByCardsRaw(dir, 3)
</script>

<template>
  <section id="upcoming" class="zebu-section upcoming-shell">
    <v-container class="upcoming-card">
      <div class="upcoming-header">
        <div class="section-head">
        <div class="reveal">
          <span class="zebu-eyebrow">Upcoming workshops</span>
          <h2 class="zebu-heading">Learn it on Saturday. Use it on Monday.</h2>
        </div>
        <div class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            Built for people who want to understand the market, not just watch reels about it.
          </p>
        </div>
      </div>

      <!-- <div class="filters-wrap reveal">
        <button
          type="button"
          class="filters-arrow filters-arrow--left"
          :class="{ 'is-visible': canScrollLeft }"
          aria-label="Scroll filters left"
          @click="scrollFilters(-1)"
        >
          <v-icon size="18">mdi-chevron-left</v-icon>
        </button>
        <div
          ref="filtersRow"
          class="filters-row"
          @scroll="updateScrollState"
        >
          <button
            v-for="f in filters"
            :key="f"
            class="zebu-filter"
            :class="{ 'zebu-filter--active': activeFilter === f }"
            @click="activeFilter = f"
          >{{ f }}</button>
        </div>
        <button
          type="button"
          class="filters-arrow filters-arrow--right"
          :class="{ 'is-visible': canScrollRight }"
          aria-label="Scroll filters right"
          @click="scrollFilters(1)"
        >
          <v-icon size="18">mdi-chevron-right</v-icon>
        </button>
      </div> -->

      <div class="view-all-row reveal">
        <router-link to="/workshops" class="view-all-link">
          View all workshops
          <v-icon size="16">mdi-arrow-right</v-icon>
        </router-link>
      </div>
      </div>

      <div class="workshops-carousel">
        <button
          type="button"
          class="workshops-nav workshops-nav--prev"
          aria-label="Previous workshops"
          @click.stop.prevent="scrollByCards(-1)"
          @mousedown.stop
        >
          <v-icon size="22">mdi-chevron-left</v-icon>
        </button>

        <div ref="workshopsTrack" class="workshops-list">
        <article
          v-for="(w, i) in items"
          :key="w.id"
          class="zebu-card zebu-card--cream workshop-card workshop-card--clickable reveal"
          :style="`--reveal-delay: ${i * 90}ms;`"
          role="link"
          tabindex="0"
          @click="handleCardClick(w)"
          @keydown.enter.prevent="handleCardClick(w)"
          @keydown.space.prevent="handleCardClick(w)"
        >
          <div class="workshop-card__media">
            <img
              v-if="resolveImage(w.image)"
              :src="resolveImage(w.image)"
              :alt="w.title"
              class="workshop-card__img"
              loading="lazy"
            />
            <img
              v-else
              :src="cardImages[i % cardImages.length]"
              :alt="w.title"
              class="workshop-card__img"
              loading="lazy"
            />
            <span class="workshop-card__date">
              <v-icon size="14" class="workshop-date__icon">mdi-calendar-blank-outline</v-icon>
              <strong>{{ parseDate(w.dateLabel).day }}</strong>
              <span>{{ parseDate(w.dateLabel).month }}</span>
            </span>
          </div>

          <div class="workshop-card__content">
            <div class="workshop-card__head">
              <span class="workshop-cat" :class="{ 'is-free': w.isFree }">
                {{ w.category }}
              </span>
            </div>

            <div class="workshop-card__body">
              <h3 class="workshop-title">{{ w.title }}</h3>
              <p class="workshop-subtitle">{{ w.description }}</p>

              <div class="workshop-meta-row">
                <span class="meta-item">{{ w.mentor }}</span>
                <span class="dot">·</span>
                <span class="meta-item">{{ w.duration }}</span>
              </div>
            </div>

            <div class="workshop-price">
              <template v-if="w.isFree">
                <span class="price-free">Free</span>
              </template>
              <template v-else>
                <span class="price-now">₹{{ w.price.toLocaleString('en-IN') }}</span>
                <span v-if="w.originalPrice" class="price-was">
                  ₹{{ w.originalPrice.toLocaleString('en-IN') }}
                </span>
              </template>
            </div>
          </div>
        </article>
        </div>

        <button
          type="button"
          class="workshops-nav workshops-nav--next"
          aria-label="Next workshops"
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
.upcoming-shell {
   padding-top: clamp(2px, 1vw, 10px);
  padding-bottom: clamp(12px, 1vw, 24px);
  padding-inline: clamp(12px, 10vw, 24px);
  background: transparent;
  margin-bottom: 50px;
}
.upcoming-card {
  position: relative;
  padding: clamp(28px, 4vw, 56px) clamp(24px, 3vw, 40px);
  margin: 0 auto;
  width: 95%;
  max-width: none;
  min-height: clamp(560px, 85vh, 900px);
  isolation: isolate;
  background: #C9EFCD;
  border-radius: clamp(20px, 2vw, 32px);
  overflow: visible;
  display: flex;
  flex-direction: column;
}
@media (max-width: 960px) {
  .upcoming-card { min-height: clamp(500px, 85vh, 800px); }
}
@media (max-width: 600px) {
  .upcoming-card { min-height: auto; }
}

.upcoming-header {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
.upcoming-header .section-head { margin-bottom: 14px; }
.upcoming-header .view-all-row { margin: -4px 0 0; }
.upcoming-card .workshops-list {
  position: relative;
  z-index: 2;
  margin-top: clamp(20px, 2.5vw, 32px);
}
.upcoming-card .workshops-list > .workshop-card {
  align-self: stretch;
  height: auto;
}
@media (max-width: 768px) {
  .upcoming-card .workshops-list {
    margin-top: 16px;
  }
}
.upcoming-card .workshops-list {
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
.view-all-link .v-icon {
  transition: transform 0.15s ease;
}
.view-all-link:hover .v-icon { transform: translateX(3px); }

.filters-wrap {
  position: relative;
  margin-bottom: 28px;
}
.filters-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.filters-arrow {
  display: none;
}

/* ----- Cards: drag-scroll carousel (mirrors SpeakersSection) ----- */
.workshops-carousel {
  position: relative;
  padding-inline: 25px;
}
.workshops-list {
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
.workshops-list::-webkit-scrollbar { display: none; }
.workshops-list > .workshop-card {
  flex: 0 0 calc((100% - 20px * 2) / 3);
}
@media (max-width: 1100px) {
  .workshops-list > .workshop-card { flex-basis: calc((100% - 20px) / 2); }
}
@media (max-width: 768px) {
  .workshops-list { gap: 14px; }
  .workshops-list > .workshop-card { flex-basis: 86%; }
}

.workshops-nav {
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
.workshops-carousel:hover .workshops-nav { opacity: 1; }
@media (hover: none) {
  .workshops-nav { display: none; }
}
.workshops-nav:hover {
  background: #fff;
  border-color: rgba(11, 31, 77, 0.45);
  color: var(--zebu-text);
}
.workshops-nav:active { transform: translateY(-50%) scale(0.96); }
.workshops-nav--prev { left: 6px; }
.workshops-nav--next { right: 6px; }
@media (max-width: 768px) {
  .workshops-carousel { padding-inline: 0; }
  .workshops-nav--prev { left: -4px; }
  .workshops-nav--next { right: -4px; }
}
@media (max-width: 600px) {
  .workshops-nav { width: 38px; height: 38px; }
}

.workshop-card {
  padding: 0;
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 0;
  overflow: hidden;
  border: 1px solid var(--zebu-border);
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.workshop-card--clickable { cursor: pointer; }
.workshop-card--clickable:hover {
  background-color: #f8f6f6;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}
.workshop-card--clickable:focus-visible {
  outline: 2px solid var(--zebu-primary);
  outline-offset: 2px;
}

.workshop-card__media {
  position: relative;
  overflow: hidden;
  min-height: 100%;
}
.workshop-card__img {
  position: absolute;
  inset: 0;
  margin: auto;
  border-radius: 15px;
  width: 90%;
  height: 90%;
  object-fit: cover;
  display: block;
}
.workshop-card__date {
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
.workshop-date__icon { color: var(--zebu-primary); }
.workshop-card__date strong,
.workshop-card__date span {
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--zebu-text);
}
.workshop-card__content {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 260px;
}
.workshop-card__head {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
}

.workshop-cat {
  font-size: 1.1rem;
  font-weight: 60;
  color: var(--zebu-primary);
  letter-spacing: -0.005em;
}
.workshop-cat.is-free { color: #0BA85F; }

.workshop-card__body { min-width: 0; }

.workshop-title {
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
.workshop-subtitle {
  margin-top: 6px;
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

.workshop-card__body { display: flex; flex-direction: column; }

.workshop-meta-row {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 0.95rem;
  color: var(--zebu-text-muted);
  font-weight: 500;
}
.workshop-meta-row .meta-item { display: inline-flex; align-items: center; }
.workshop-meta-row .dot { color: var(--zebu-text-disabled); margin: 0 4px; }

.workshop-price {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-top: 4px;
  margin-top: auto;
}
.price-now {
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--zebu-text);
  font-feature-settings: 'tnum';
}
.price-was {
  font-size: 0.98rem;
  color: var(--zebu-text-muted);
  text-decoration: line-through;
  font-feature-settings: 'tnum';
}
.price-free {
  font-size: 1.4rem;
  font-weight: 700;
  color: #0BA85F;
  letter-spacing: -0.02em;
}

@media (max-width: 768px) {
  .filters-wrap {
    margin-left: -16px;
    margin-right: -16px;
  }
  .filters-row {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 4px 8px;
    margin: 0 44px;
    scroll-behavior: smooth;
  }
  .filters-row::-webkit-scrollbar { display: none; }
  .filters-row .zebu-filter { flex: 0 0 auto; }

  .filters-arrow {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 32px;
    height: 32px;
    border-radius: 999px;
    background: #fff;
    color: var(--zebu-text);
    border: 1px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
    cursor: pointer;
    opacity: 0;
    pointer-events: none;
    transition: opacity 160ms ease;
    z-index: 2;
  }
  .filters-arrow.is-visible {
    opacity: 1;
    pointer-events: auto;
  }
  .filters-arrow--left { left: 4px; }
  .filters-arrow--right { right: 4px; }

}
@media (min-width: 769px) and (max-width: 1100px) {
  .workshops-list { grid-template-columns: 1fr; }
  .workshop-card { grid-template-columns: 180px 1fr; }
}
@media (max-width: 960px) {
  .workshop-card__content { min-height: 0; }
  .workshop-title,
  .workshop-subtitle {
    -webkit-line-clamp: unset;
    line-clamp: unset;
    overflow: visible;
    display: block;
    min-height: 0;
  }
  .upcoming-shell { padding-inline: 0; margin-bottom: 24px; }
  .upcoming-card { width: 100%; border-radius: 0; padding: 28px 14px 32px; }
  .upcoming-card .workshops-list { margin-top: 18px; }
  .workshops-carousel { padding-inline: 0; }
  .workshops-nav { display: none !important; }
  .workshops-list {
    flex-direction: column;
    overflow-x: visible;
    gap: 16px;
    padding: 0;
    margin-inline: 0;
    scroll-snap-type: none;
  }
  .workshops-list > .workshop-card {
    flex: 0 0 auto;
    width: 100%;
    grid-template-columns: 1fr;
    border-radius: 16px;
  }
  .workshop-card__media {
    min-height: 0;
    aspect-ratio: 5 / 3;
    background: transparent;
    padding: 0;
  }
  .workshop-card__img {
    position: relative;
    inset: auto;
    width: 100%;
    height: 100%;
    border-radius: 0;
    object-position: center 25%;
  }
  .workshop-card__date { top: 10px; left: 10px; padding: 4px 9px; }
  .workshop-card__date strong,
  .workshop-card__date span { font-size: 13px; }
  .workshop-card__content { padding: 18px 18px 20px; gap: 10px; }
  .workshop-card__head { gap: 8px; }
  .workshop-cat { font-size: 15px; }
  .workshop-title { font-size: 20px; line-height: 1.3; }
  .workshop-subtitle {
    font-size: 17px;
    line-height: 1.55;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }
  .workshop-meta-row { margin-top: 10px; font-size: 15px; }
  .workshop-price { padding-top: 6px; margin-top: 4px; }
  .price-now, .price-free { font-size: 22px; }
  .price-was { font-size: 15px; }
  .view-all-link { font-size: 16px; }
}
@media (max-width: 600px) {
  .workshop-title { font-size: 19px; }
  .workshop-subtitle { font-size: 16px; }
  .workshop-cat { font-size: 14px; }
  .workshop-meta-row { font-size: 14px; }
  .price-now, .price-free { font-size: 20px; }
  .price-was { font-size: 14px; }
}
@media (min-width: 601px) and (max-width: 960px) {
  .upcoming-card { padding: 32px 20px 36px; }
  .workshops-list {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 18px;
  }
  .workshops-list > .workshop-card {
    width: calc((100% - 18px) / 2);
  }
}

.zebu-heading{
  max-width: 21ch;
}
</style>

<style>
html {
  scroll-behavior: smooth;
}
</style>
