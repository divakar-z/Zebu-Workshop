<script setup>
import { computed, ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content'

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
  if (activeFilter.value === 'All workshops') return content.workshops
  if (activeFilter.value === 'Free events') return content.workshops.filter(w => w.isFree)
  return content.workshops.filter(w => w.category === activeFilter.value)
})

function handleCardClick(w) {
  try {
    localStorage.setItem(SELECTED_KEY, JSON.stringify(w))
  } catch (e) {
    // localStorage unavailable (private mode / quota) — detail view falls back to store lookup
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
</script>

<template>
  <section class="workshops-page">
    <v-container class="page-banner-wrap">
      <div class="page-banner">
        <h1 class="page-title">Explore Trading Workshops</h1>
        <p class="page-subtitle">
          Live, hands-on workshops from people who actually trade — options, technical analysis, algo, price action and more.
        </p>
      </div>
    </v-container>

    <v-container class="workshops-body">
       <nav class="breadcrumb" aria-label="Breadcrumb">
          <router-link to="/" class="breadcrumb__link">Home</router-link>
          <v-icon size="14" class="breadcrumb__sep">mdi-chevron-right</v-icon>
          <span class="breadcrumb__current">Workshops</span>
        </nav>
      <div class="filters-wrap">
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
      </div>

      <p v-if="items.length === 0" class="empty-state">
        No workshops in this category yet. Try another filter.
      </p>

      <div v-else class="workshops-list">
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
            <div v-else class="workshop-card__img workshop-card__img--ph" aria-hidden="true">
              <v-icon size="32" color="#0037B7">mdi-school-outline</v-icon>
            </div>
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
    </v-container>
  </section>
</template>

<style scoped>
.workshops-page {
  background: var(--zebu-surface);
  min-height: 100vh;
}

/* ----- Header banner ----- */
.page-banner-wrap {
  padding-top: 24px;
  padding-bottom: 8px;
}
.page-banner {
  position: relative;
  background-image: linear-gradient(
    to right bottom,
    #003F9E,
    #0047B1,
    #004FC4,
    #0057D8,
    #005FEC
  );
  border-radius: clamp(18px, 2vw, 28px);
  padding: clamp(28px, 4vw, 80px) clamp(24px, 4vw, 56px);
  overflow: hidden;
}
.page-banner .breadcrumb,
.page-banner .breadcrumb__link,
.page-banner .breadcrumb__sep { color: rgba(255, 255, 255, 0.78); }
.page-banner .breadcrumb__link { text-decoration-color: rgba(255, 255, 255, 0.35); }
.page-banner .breadcrumb__link:hover { color: #fff; }
.page-banner .breadcrumb__current { color: rgba(255, 255, 255, 0.78); }
.page-banner .page-title { color: #fff; }
.page-banner .page-subtitle { color: rgba(255, 255, 255, 0.85); }

.breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1rem;
  font-weight: 70 !important;
  color: var(--zebu-text-muted);
  margin-bottom: 18px;
}
.breadcrumb__link {
  color: var(--zebu-text-muted);
  font-weight: 70 !important;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(0,0,0,0.18);
}
.breadcrumb__link:hover { color: var(--zebu-primary); }
.breadcrumb__sep { color: var(--zebu-text-disabled); }
.breadcrumb__current {
  color: var(--zebu-text-muted);
  font-weight: 70 !important;
}

.page-title {
  font-family: 'tenon', var(--zebu-font, sans-serif);
  font-size: clamp(1.9rem, 3.2vw, 2.8rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--zebu-text);
  margin-bottom: 12px;
}
.page-subtitle {
  font-size: clamp(0.95rem, 1vw, 2rem);
  color: white !important;
  max-width: 60ch;
  line-height: 1.55;
}

/* ----- Body ----- */
.workshops-body {
  padding-bottom: 80px;
  padding-inline: 60px;
}

.filters-wrap {
  position: relative;
  margin-top: 4px;
  margin-bottom: 18px;
}
.filters-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.filters-row :deep(.zebu-filter) {
  font-size: 1rem;
  font-weight: 70 !important;
  padding: 6px 16px;
}
.filters-arrow { display: none; }

.empty-state {
  padding: 60px 0;
  text-align: center;
  color: var(--zebu-text-muted);
  font-size: 0.95rem;
}

/* ----- Cards (mirrors UpcomingSection styling) ----- */
.workshops-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.workshop-card {
  padding: 0;
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 0;
  overflow: hidden;
  border: 1px solid var(--zebu-border);
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.workshop-card--clickable {
  cursor: pointer;
}
.workshop-card--clickable:hover {
  background-color: #f8f6f6 !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}
.workshop-card--clickable:focus-visible {
  outline: 2px solid var(--zebu-primary);
  outline-offset: 2px;
}

/* Media (left side) */
.workshop-card__media {
  position: relative;
  /* background: #EEF2FB; */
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
.workshop-card__img--ph {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #E8EEFB 0%, #DCE5F6 100%);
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
.workshop-date__icon {
  color: var(--zebu-primary);
}
.workshop-card__date strong,
.workshop-card__date span {
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--zebu-text);
}

/* Content (right side) */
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
  font-weight: 70;
  color: var(--zebu-primary);
  letter-spacing: -0.005em;
}
.workshop-cat.is-free {
  color: #0BA85F;
}

.workshop-card__body { min-width: 0; display: flex; flex-direction: column; }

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

@media (max-width: 1100px) {
  .workshops-list { grid-template-columns: 1fr; }
  .workshop-card { grid-template-columns: 180px 1fr; }
}
@media (max-width: 768px) {
  .workshop-card { grid-template-columns: 1fr; }
  .workshop-card__media { min-height: 160px; }
  .workshop-card__img,
  .workshop-card__img--ph { position: relative; }
  .page-banner-wrap { padding-top: 16px; }
  .filters-wrap { margin-left: -16px; margin-right: -16px; }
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
    border: 1px solid rgba(0,0,0,0.08);
    box-shadow: 0 2px 6px rgba(0,0,0,0.08);
    cursor: pointer;
    opacity: 0;
    pointer-events: none;
    transition: opacity 160ms ease;
    z-index: 2;
  }
  .filters-arrow.is-visible { opacity: 1; pointer-events: auto; }
  .filters-arrow--left { left: 4px; }
  .filters-arrow--right { right: 4px; }

  .workshops-list { grid-template-columns: 1fr; gap: 14px; }
  .workshop-card__content { padding: 18px 20px; }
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
  .page-banner-wrap { padding: 0 !important; max-width: 100% !important; }
  .page-banner { border-radius: 0; padding: clamp(28px, 8vw, 56px) clamp(20px, 5vw, 32px); }
  .workshops-body { padding-inline: 16px !important; padding-bottom: 48px; }
  .workshops-list { grid-template-columns: 1fr; gap: 16px; }
  .workshop-card {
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
  .workshop-card__img--ph { position: relative; }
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
  .page-title { font-size: 32px; }
  .page-subtitle { font-size: 17px; }
  .breadcrumb { font-size: 14px; }
  .filters-row :deep(.zebu-filter) { font-size: 15px; }
}
@media (max-width: 600px) {
  .workshop-title { font-size: 19px; }
  .workshop-subtitle { font-size: 16px; }
  .workshop-cat { font-size: 14px; }
  .workshop-meta-row { font-size: 14px; }
  .price-now, .price-free { font-size: 20px; }
  .price-was { font-size: 14px; }
  .page-title { font-size: 28px; }
  .page-subtitle { font-size: 16px; }
  .breadcrumb { font-size: 13px; }
}
@media (min-width: 601px) and (max-width: 960px) {
  .workshops-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
}
</style>
