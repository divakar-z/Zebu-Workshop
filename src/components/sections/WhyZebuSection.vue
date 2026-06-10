<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const items = computed(() => content.whyZebu)
</script>

<template>
  <section id="why" class="zebu-section zebu-section--cream">
    <v-container>
      <div class="why-panel mt-n12">
        <div class="section-head">
          <div class="reveal">
            <span class="zebu-eyebrow">Why Zebu</span>
            <h2 class="zebu-heading">Six things that make our workshops different.</h2>
          </div>
          <div class="reveal" style="--reveal-delay: 80ms;">
            <p class="zebu-subheading">
              We're a SEBI-registered broker that's been in the markets since 2013.
              The people teaching are the same people executing.
            </p>
          </div>
        </div>

        <div class="reason-list">
          <article
            v-for="(item, i) in items"
            :key="i"
            class="reason-card reveal"
            :style="`--reveal-delay: ${i * 70}ms;`"
          >
            <div class="reason-head">
              <div v-if="item.illustration" class="reason-illustration">
                <img :src="item.illustration" :alt="item.title" loading="lazy" />
              </div>
              <div v-else class="reason-icon">
                <v-icon size="22">{{ item.icon || 'mdi-circle-small' }}</v-icon>
              </div>
              <div class="reason-num">{{ String(i + 1).padStart(2, '0') }}</div>
            </div>
            <div class="reason-content">
              <h3 class="reason-title">{{ item.title }}</h3>
              <p class="reason-body">{{ item.body }}</p>
            </div>
          </article>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.why-panel {
  /* background: #F4F7FE; */
  border-radius: var(--zebu-radius-lg);
  padding: 40px;
}
@media (max-width: 960px) {
  .why-panel { padding: 28px 0 0; margin-top: 0; }
}
@media (max-width: 600px) {
  .why-panel { padding-top: 20px; }
}

.section-head { margin-bottom: 32px; }

.reason-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
@media (max-width: 960px) {
  .reason-list { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .reason-list { grid-template-columns: 1fr; }
}

.reason-card {
  background: #fff;
  border: 1px solid #E5EBEC;
  border-radius: var(--zebu-radius-lg);
  padding: 28px 24px;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.reason-card:hover {
  background-color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.reason-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
}

.reason-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: #EEF2FF;
  color: #003f9e;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.reason-illustration {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.reason-illustration img {
  height: 100%;
  width: auto;
  max-width: 100%;
  object-fit: contain;
}

.reason-num {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #8AA0D8;
  font-feature-settings: 'tnum';
}

.reason-title {
  font-family: var(--zebu-font-secondary);
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  transition: color 0.25s ease;
}
.reason-card:hover .reason-title { color: #005fec; }

.reason-body {
  margin-top: 8px;
  font-size: 1rem;
  line-height: 1.55;
  color: #444;
}

@media (max-width: 960px) {
  .reason-title { font-size: 20px; line-height: 1.3; }
  .reason-body { font-size: 17px; line-height: 1.55; }
  .reason-num { font-size: 14px; }
}
@media (max-width: 600px) {
  .reason-card { padding: 20px; min-height: 0; }
  .reason-head { margin-bottom: 16px; }
  .reason-icon, .reason-illustration { width: 40px; height: 40px; }
  .reason-title { font-size: 18px; line-height: 1.3; }
  .reason-body { font-size: 16px; line-height: 1.55; }
  .reason-num { font-size: 13px; }
}

@media (prefers-reduced-motion: reduce) {
  .reason-card, .reason-title { transition: none !important; }
}
</style>
