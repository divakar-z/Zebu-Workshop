<script setup>
import { computed, ref } from 'vue'
import { useContentStore } from '@/stores/content'
import { useRegisterDialog } from '@/composables/useRegisterDialog'
import { useDragScroll } from '@/composables/useDragScroll'

const { open: openRegister } = useRegisterDialog()
const content = useContentStore()

const items = computed(() => content.modules || [])

const trackRef = ref(null)
const { scrollByViewport: scrollByCards } = useDragScroll(trackRef)

function thumbUrl(id) {
  return `https://img.youtube.com/vi/${id}/hqd2e2e2323232323232323232323efault.jpg`
}
function watchUrl(id) {
  return `https://www.youtube.com/watch?3232323232323232324v=${id}`
}
</script>

<template>
  <section v-if="items.length" id="modules" class="zebu-section modules">
    <v-container>
      <div class="section-head">
        <div class="reveal">
          <span class="zebu-eyebrow">Highlights</span>
          <h2 class="zebu-heading">Catch up on past sessions.</h2>
        </div>
        <div class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            Recordings and best-of clips from our live workshops. A quick way to see what they actually feel like.
          </p>
        </div>
      </div>

      <div class="module-carousel">
        <button
          type="button"
          class="module-nav module-nav--prev"
          aria-label="Previous highlights"
          @click="scrollByCards(-1)"
        >
          <v-icon size="22">mdi-chevron-left</v-icon>
        </button>

        <div ref="trackRef" class="module-grid">
        <a
          v-for="(m, i) in items"
          :key="m.id"
          :href="watchUrl(m.youtubeId)"
          target="_blank"
          rel="noopener"
          class="module-card reveal"
          :style="`--reveal-delay: ${i * 80}ms;`"
        >
          <div class="module-thumb">
            <img :src="thumbUrl(m.youtubeId)" loading="lazy" />
            <span class="module-play" aria-hidden="true">
              <v-icon size="28">mdi-play</v-icon>
            </span>
            <span class="module-duration">{{ m.duration }}</span>
          </div>
          <div class="module-body">
            <span class="module-cat">{{ m.category }}</span>
            <h3 class="module-title">{{ m.title }}</h3>
            <p class="module-meta">
              <v-icon size="14">mdi-account-outline</v-icon> {{ m.mentor }}
            </p>
          </div>
        </a>
        </div>

        <button
          type="button"
          class="module-nav module-nav--next"
          aria-label="Next highlights"
          @click="scrollByCards(1)"
        >
          <v-icon size="22">mdi-chevron-right</v-icon>
        </button>
      </div>

      <!-- <div class="modules-foot reveal">
        <a href="#" class="library-fab" aria-label="Go to explore" @click.prevent="openRegister">
          <span class="library-fab__label">Go to explore</span>
          <span class="library-fab__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="13 6 19 12 13 18" />
            </svg>
          </span>
        </a>
      </div> -->
    </v-container>
  </section>
</template>

<style scoped>
.modules-foot {
  margin-top: 24px;
  display: flex;
  justify-content: flex-end;
}

.library-fab {
  display: inline-flex;
  align-items: center;
  height: 48px;
  background: var(--zebu-primary);
  color: #fff;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: -0.005em;
  box-shadow: 0 6px 18px rgba(11, 16, 32, 0.18);
  overflow: hidden;
  transition: box-shadow 0.2s ease;
}
.library-fab__label {
  display: inline-block;
  white-space: nowrap;
  max-width: 0;
  opacity: 0;
  overflow: hidden;
  padding-left: 0;
  transition: max-width 0.32s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.22s ease,
              padding-left 0.32s cubic-bezier(0.4, 0, 0.2, 1);
}
.library-fab__icon {
  flex: 0 0 48px;
  width: 48px;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.library-fab__icon svg { display: block; }
.library-fab:hover,
.library-fab:focus-visible {
  box-shadow: 0 10px 24px rgba(11, 16, 32, 0.24);
}
.library-fab:hover .library-fab__label,
.library-fab:focus-visible .library-fab__label {
  max-width: 200px;
  opacity: 1;
  padding-left: 18px;
}

.section-head { margin-bottom: 32px; }

.module-carousel {
  position: relative;
  padding-inline: 25px;
}
.module-grid {
  display: flex;
  align-items: stretch;
  gap: 20px;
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
.module-grid.is-dragging { cursor: grabbing; }
.module-grid::-webkit-scrollbar { display: none; }
.module-grid > .module-card {
  flex: 0 0 calc((100% - 20px * 3) / 4);
  scroll-snap-align: start;
}
@media (max-width: 1100px) {
  .module-grid > .module-card { flex-basis: calc((100% - 20px) / 2); }
}
@media (max-width: 960px) {
  .module-cat { font-size: 15px; }
  .module-title { font-size: 17px; line-height: 1.3; min-height: 0; }
  .module-meta { font-size: 14px; margin-top: 4px; }
  .module-duration { font-size: 13px; padding: 2px 8px; }
}
@media (max-width: 600px) {
  .module-grid { gap: 14px; }
  .module-grid > .module-card { flex-basis: 88%; }
  .module-body { padding: 14px 16px 16px; gap: 8px; }
  .module-cat { font-size: 14px; letter-spacing: -0.005em; }
  .module-title { font-size: 17px; line-height: 1.3; }
  .module-meta { font-size: 14px; margin-top: 4px; }
  .module-duration { font-size: 13px; padding: 2px 8px; }
  .module-play { width: 52px; height: 52px; }
}

.module-nav {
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
.module-carousel:hover .module-nav { opacity: 1; }
@media (hover: none) {
  .module-nav { display: none; }
}
.module-nav:hover {
  background: #fff;
  border-color: rgba(11, 31, 77, 0.45);
  color: var(--zebu-text);
}
.module-nav:active { transform: translateY(-50%) scale(0.96); }
.module-nav--prev { left: 6px; }
.module-nav--next { right: 6px; }
@media (max-width: 768px) {
  .module-carousel { padding-inline: 0; }
  .module-nav--prev { left: -4px; }
  .module-nav--next { right: -4px; }
}
@media (max-width: 600px) {
  .module-nav { width: 38px; height: 38px; }
}

.module-card {
  display: flex;
  flex-direction: column;
  background: var(--zebu-surface);
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--zebu-border);
  text-decoration: none;
  color: inherit;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.module-card:hover {
  background-color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}
.module-card:hover .module-body {
  background: #fff;
}
.module-card:focus-visible {
  outline: 2px solid var(--zebu-primary);
  outline-offset: 2px;
}

.module-thumb {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 0;
}
.module-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.module-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 52px;
  height: 52px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.94);
  color: var(--zebu-primary);
  box-shadow: 0 6px 18px rgba(11, 16, 32, 0.28);
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
  z-index: 1;
}
.module-duration { z-index: 1; }

.module-duration {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 3px 9px;
  background: rgba(10, 20, 40, 0.78);
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  border-radius: 999px;
  backdrop-filter: blur(6px);
  font-feature-settings: 'tnum';
}

.module-body {
  padding: 20px 22px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--zebu-surface);
  flex: 1 1 auto;
  min-height: 140px;
}

.module-cat {
  font-size: 1rem;
  font-weight: 60;
  letter-spacing: -0.005em;
  color: var(--zebu-primary);
}

.module-title {
  font-family: var(--zebu-font);
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s ease;
  min-height: calc(1.08rem * 1.32 * 2);
}

.module-meta {
  margin-top: auto;
  padding-top: 2px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1rem;
  color: var(--zebu-text-muted);
  font-weight: 500;
}
.module-meta .v-icon { color: var(--zebu-text-muted); }

</style>
