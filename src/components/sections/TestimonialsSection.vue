<script setup>
import { computed, ref } from 'vue'
import { useContentStore } from '@/stores/content'
import { useDragScroll } from '@/composables/useDragScroll'

const content = useContentStore()
const items = computed(() => content.testimonials || [])

const trackRef = ref(null)
const { scrollByCards: scrollByCardsRaw } = useDragScroll(trackRef)
const scrollByCards = (dir) => scrollByCardsRaw(dir, 3)

function initials(name) {
  if (!name) return ''
  return name
    .replace(/\.$/, '')
    .split(/\s+/)
    .map(p => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

const accents = ['#0B5FFF', '#6EA0FF', '#0B1F4D', '#3B82F6', '#1E40AF']
</script>

<template>
  <section id="voices" class="zebu-section testimonials">
    <v-container>
      <div class="section-head">
        <div class="reveal">
          <span class="zebu-eyebrow">Student feedback</span>
          <h2 class="zebu-heading">What traders say after the session ends.</h2>
        </div>
        <div class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            Honest reviews from traders who took a Zebu workshop, traded what they learned,
            and came back with the result.
          </p>
        </div>
      </div>

      <div v-if="items.length" class="t-carousel">
        <button
          type="button"
          class="t-nav t-nav--prev"
          aria-label="Previous testimonials"
          @click="scrollByCards(-1)"
        >
          <v-icon size="22">mdi-chevron-left</v-icon>
        </button>

        <div ref="trackRef" class="t-grid">
        <article v-for="(t, i) in items" :key="i" class="t-card reveal" :style="`--reveal-delay: ${i * 80}ms;`">
          <div class="t-head">
            <div class="t-media">
              <img
                v-if="t.image"
                :src="t.image"
                :alt="t.name"
                loading="lazy"
                class="t-photo"
              />
              <div
                v-else
                class="t-photo t-photo--initials"
                :style="{ background: accents[i % accents.length] }"
              >{{ initials(t.name) }}</div>
            </div>
            <div class="t-meta">
              <div class="t-name">{{ t.name }}</div>
              <div class="t-sub">{{ t.city }}</div>
              <div class="t-stars" aria-label="5 out of 5">
                <v-icon v-for="n in (t.rating || 5)" :key="n" size="15" color="#F5A524">mdi-star</v-icon>
              </div>
            </div>
          </div>

          <p class="t-quote">
            <span class="t-mark" aria-hidden="true">“</span>{{ t.quote }}<span class="t-mark t-mark--close" aria-hidden="true">”</span>
          </p>
        </article>
        </div>

        <button
          type="button"
          class="t-nav t-nav--next"
          aria-label="Next testimonials"
          @click="scrollByCards(1)"
        >
          <v-icon size="22">mdi-chevron-right</v-icon>
        </button>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.testimonials {
  background: var(--zebu-cream);
  /* border-top: 1px solid var(--zebu-cream-strong); */
}

.section-head { margin-bottom: 40px; }

.t-carousel {
  position: relative;
  padding-inline: 25px;
}
.t-grid {
  display: flex;
  align-items: stretch;
  gap: 24px;
  overflow-x: auto;
  overflow-y: visible;
  touch-action: pan-x pan-y;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 8px;
  padding: 4px 4px 16px;
  margin-inline: -4px;
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
  user-select: none;
}
.t-grid.is-dragging { cursor: grabbing; }
.t-grid::-webkit-scrollbar { display: none; }
.t-grid > .t-card {
  flex: 0 0 calc((100% - 24px * 2) / 3);
  scroll-snap-align: start;
}
@media (max-width: 960px) {
  .t-grid > .t-card { flex-basis: calc((100% - 24px) / 2); }
}
@media (max-width: 960px) {
  .t-name { font-size: 18px; }
  .t-sub { font-size: 14px; }
  .t-quote { font-size: 17px; line-height: 1.6; }
}
@media (max-width: 600px) {
  .t-grid { gap: 14px; }
  .t-grid > .t-card { flex-basis: 88%; }
  .t-media { width: 64px; height: 64px; }
  .t-head { gap: 12px; margin-bottom: 12px; }
  .t-name { font-size: 17px; }
  .t-sub { font-size: 13px; }
  .t-quote { font-size: 16px; line-height: 1.55; }
}

.t-nav {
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
.t-carousel:hover .t-nav { opacity: 1; }
@media (hover: none) {
  .t-nav { display: none; }
}
.t-nav:hover {
  background: #fff;
  border-color: rgba(11, 31, 77, 0.45);
  color: var(--zebu-text);
}
.t-nav:active { transform: translateY(-50%) scale(0.96); }
.t-nav--prev { left: 6px; }
.t-nav--next { right: 6px; }
@media (max-width: 768px) {
  .t-carousel { padding-inline: 0; }
  .t-nav--prev { left: -4px; }
  .t-nav--next { right: -4px; }
}
@media (max-width: 600px) {
  .t-nav { width: 38px; height: 38px; }
}

.t-card {
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-cream-strong);
  border-radius: var(--zebu-radius-lg);
  box-shadow: var(--zebu-shadow-sm);
  padding: 20px;
  display: flex;
  flex-direction: column;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.t-card:hover {
  background-color: #f8f6f6;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.t-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}
.t-media {
  width: 96px;
  height: 96px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--zebu-cream);
  border: 2px solid var(--zebu-surface);
  box-shadow: 0 0 0 1px var(--zebu-cream-strong);
  flex-shrink: 0;
}
.t-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.t-card:hover .t-photo { transform: scale(1.04); }

.t-photo--initials {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.t-quote {
  font-size: 1rem;
  line-height: 1.65;
  color: var(--zebu-text);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.005em;
  margin: 0 4px 16px;
  flex-grow: 1;
}

.t-mark {
  font-family: var(--zebu-font-secondary);
  font-style: normal;
  color: var(--zebu-text-muted);
  font-size: 1.05rem;
  margin-right: 2px;
}
.t-mark--close { margin-left: 2px; margin-right: 0; }

.t-meta { display: flex; flex-direction: column; gap: 4px; min-width: 0; }

.t-name {
  font-size: 1rem;
  font-weight: 700;
  color: var(--zebu-text);
  letter-spacing: -0.01em;
}

.t-sub {
  font-size: 1rem;
  color: var(--zebu-primary);
  font-weight: 500;
}

.t-stars {
  display: inline-flex;
  gap: 1px;
  flex-shrink: 0;
  margin-top: 2px;
}
</style>
