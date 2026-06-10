<script setup>
import { computed, ref } from 'vue'
import { useContentStore } from '@/stores/content'
import { useDragScroll } from '@/composables/useDragScroll'
import speakerImg2 from '@/assets/2.png'
import speakerImg3 from '@/assets/3.png'

const speakerImages = [speakerImg3, speakerImg3]
const photoFor = (s, i) => s.photo || speakerImages[i % speakerImages.length]

const content = useContentStore()
const speakers = computed(() => content.speakers)

const blueAccents = ['#0B5FFF', '#6EA0FF', '#0B1F4D', '#3B82F6', '#1E40AF']

const trackRef = ref(null)
const { scrollByViewport: scrollByCards } = useDragScroll(trackRef)
</script>

<template>
  <section id="mentors" class="zebu-section speakers">
    <v-container>
      <div class="section-head">
        <div class="reveal">
          <span class="zebu-eyebrow">Speakers &amp; mentors</span>
          <h2 class="zebu-heading">Learn from traders, not content creators.</h2>
        </div>
        <div class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            Our roster is curated. Every speaker has years of live market experience and verified track records.
          </p>
        </div>
      </div>

      <div class="speakers-carousel">
        <button
          type="button"
          class="speakers-nav speakers-nav--prev"
          aria-label="Previous speakers"
          @click="scrollByCards(-1)"
        >
          <v-icon size="22">mdi-chevron-left</v-icon>
        </button>

        <div ref="trackRef" class="speakers-track">
          <article
            v-for="(s, i) in speakers"
            :key="s.id"
            class="speaker-card reveal"
            :style="`--reveal-delay: ${i * 70}ms;`"
          >
            <div class="speaker-photo">
              <img :src="photoFor(s, i)" :alt="s.name" />
            </div>
            <h3 class="speaker-name">{{ s.name }}</h3>
            <div class="speaker-role">{{ s.role }} · {{ s.experienceYears }} yrs</div>
            <p class="speaker-bio">{{ s.bio }}</p>
            <div class="speaker-tags">
              <!-- <span
                v-for="t in s.tags.filter(t => {
                  const u = String(t).toUpperCase().trim()
                  if (u === String(s.role).toUpperCase().trim()) return false
                  if (u.replace(/\+/g, '').replace(/\s+/g, ' ') === `${s.experienceYears} YRS`) return false
                  return true
                })"
                :key="t"
                class="speaker-tag"
              >{{ t }}</span> -->
            </div>
          </article>
        </div>

        <button
          type="button"
          class="speakers-nav speakers-nav--next"
          aria-label="Next speakers"
          @click="scrollByCards(1)"
        >
          <v-icon size="22">mdi-chevron-right</v-icon>
        </button>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.speakers {
  background: var(--zebu-surface);
  /* border-top: 1px solid var(--zebu-border); */
}

.section-head { margin-bottom: 32px; }

/* ---- Carousel ---- */
.speakers-carousel {
  position: relative;
  padding-inline: 25px;
}
.speakers-track {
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
.speakers-track.is-dragging { cursor: grabbing; }
.speakers-track::-webkit-scrollbar { display: none; }
.speakers-track > .speaker-card {
  flex: 0 0 calc((100% - 24px * 5) / 4);
  scroll-snap-align: start;
}
@media (max-width: 960px) {
  .speakers-track > .speaker-card { flex-basis: calc((100% - 24px) / 2); }
}
@media (max-width: 600px) {
  .speakers-track { gap: 14px; }
  .speakers-track > .speaker-card { flex-basis: 88%; }
}

.speakers-nav {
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
.speakers-carousel:hover .speakers-nav { opacity: 1; }
@media (hover: none) {
  .speakers-nav { display: none; }
}
.speakers-nav:hover {
  background: #fff;
  border-color: rgba(11, 31, 77, 0.45);
  color: var(--zebu-text);
}
.speakers-nav:active { transform: translateY(-50%) scale(0.96); }
.speakers-nav--prev { left: 6px; }
.speakers-nav--next { right: 6px; }
@media (max-width: 768px) {
  .speakers-carousel { padding-inline: 0; }
  .speakers-nav--prev { left: -4px; }
  .speakers-nav--next { right: -4px; }
}
@media (max-width: 600px) {
  .speakers-nav { width: 38px; height: 38px; }
}

.speaker-card {
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-border);
  border-radius: var(--zebu-radius-lg);
  box-shadow: var(--zebu-shadow-sm);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.speaker-card > :not(.speaker-photo) { padding-left: 24px; padding-right: 24px; }
.speaker-card > :last-child { padding-bottom: 24px; }
.speaker-card:hover {
  background-color: #f8f6f6;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.speaker-photo {
  width: 100%;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  margin-bottom: 18px;
}
.speaker-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.speaker-card:hover .speaker-photo img { transform: scale(1.04); }

.speaker-name {
  font-family: var(--zebu-font);
  margin-top: 4px;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
}

.speaker-role {
  margin-top: 3px;
  font-size: 1rem;
  color: var(--zebu-primary);
  font-weight: 50;
}

.speaker-bio {
  margin-top: 14px;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--zebu-text-muted);
  flex: 1 1 auto;
}

.speaker-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 20px;
}
.speaker-tag {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 4px 8px;
  border: 1px solid var(--zebu-border);
  border-radius: 4px;
  color: var(--zebu-text-muted);
  background: var(--zebu-cream);
  font-feature-settings: 'tnum';
}

@media (max-width: 960px) {
  .speaker-name { font-size: 19px; }
  .speaker-role { font-size: 15px; }
  .speaker-bio { font-size: 17px; line-height: 1.55; }
  .speaker-tag { font-size: 12px; }
}
@media (max-width: 600px) {
  .speaker-card > :not(.speaker-photo) { padding-left: 16px; padding-right: 16px; }
  .speaker-card > :last-child { padding-bottom: 16px; }
  .speaker-photo { margin-bottom: 12px; }
  .speaker-name { font-size: 18px; }
  .speaker-role { font-size: 14px; }
  .speaker-bio { margin-top: 8px; font-size: 16px; line-height: 1.55; }
  .speaker-tags { margin-top: 12px; gap: 4px; }
  .speaker-tag { font-size: 11px; padding: 3px 6px; }
}
</style>
