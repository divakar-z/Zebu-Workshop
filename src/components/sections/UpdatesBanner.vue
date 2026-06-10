<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const index = ref(0)
let timer = null

const items = computed(() =>
  (content.updates || []).filter((u) => u.show_in_banner)
)

const hasMultiple = computed(() => items.value.length > 1)
const current = computed(() => items.value[index.value % (items.value.length || 1)] || null)

function categoryLabel(c) {
  return { webinar: 'Webinar', speaker: 'Speaker', schedule: 'Schedule', highlight: 'Highlight' }[c] || 'Update'
}

function startTimer() {
  stopTimer()
  timer = setInterval(() => {
    if (items.value.length > 1) index.value = (index.value + 1) % items.value.length
  }, 6000)
}

function stopTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function prev() {
  if (!items.value.length) return
  index.value = (index.value - 1 + items.value.length) % items.value.length
  startTimer()
}

function next() {
  if (!items.value.length) return
  index.value = (index.value + 1) % items.value.length
  startTimer()
}

onMounted(startTimer)
onBeforeUnmount(stopTimer)
</script>

<template>
  <div v-if="current" class="updates-banner" :data-category="current.category">
    <div class="updates-banner__inner">
      <span class="updates-banner__chip">{{ categoryLabel(current.category) }}</span>
      <span class="updates-banner__text">
        <strong>{{ current.title }}</strong>
        <span v-if="current.body" class="updates-banner__sep">—</span>
        <span v-if="current.body" class="updates-banner__body">{{ current.body }}</span>
      </span>
      <a
        v-if="current.link_url && current.link_label"
        :href="current.link_url"
        class="updates-banner__cta"
      >
        {{ current.link_label }}
        <v-icon size="14">mdi-arrow-right</v-icon>
      </a>
      <div v-if="hasMultiple" class="updates-banner__nav" role="group" aria-label="Announcements navigation">
        <button
          class="updates-banner__navbtn"
          aria-label="Previous announcement"
          @click="prev"
        >
          <v-icon size="16">mdi-chevron-left</v-icon>
        </button>
        <span class="updates-banner__count" aria-live="polite">
          {{ (index % items.length) + 1 }} / {{ items.length }}
        </span>
        <button
          class="updates-banner__navbtn"
          aria-label="Next announcement"
          @click="next"
        >
          <v-icon size="16">mdi-chevron-right</v-icon>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.updates-banner {
  --banner-accent: var(--zebu-primary);
  --banner-bg: #E8EEFB;
  background: var(--banner-bg);
  color: var(--zebu-text);
  border-bottom: 1px solid color-mix(in srgb, var(--banner-accent) 22%, var(--zebu-border));
}
.updates-banner[data-category="webinar"] {
  --banner-accent: #0047B1;
  --banner-bg: #E1EAFA;
}
.updates-banner[data-category="speaker"] {
  --banner-accent: #003F9E;
  --banner-bg: #DCE5F6;
}
.updates-banner[data-category="schedule"] {
  --banner-accent: #92400E;
  --banner-bg: #FBEAD2;
}
.updates-banner[data-category="highlight"] {
  --banner-accent: #166534;
  --banner-bg: #DCEFE0;
}

.updates-banner__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 9px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 0.88rem;
  line-height: 1.4;
}

.updates-banner__chip {
  flex: 0 0 auto;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--banner-accent);
  color: #fff;
  font-size: 0.77rem;
  font-weight: 500;
  letter-spacing: 0.13em;
  /* text-transform: uppercase; */
}

.updates-banner__text {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--zebu-text);
}
.updates-banner__text strong {
  font-weight: 50;
}
.updates-banner__sep {
  margin: 0 8px;
  color: var(--zebu-text-disabled);
}
.updates-banner__body {
  color: var(--zebu-text-muted);
}

.updates-banner__cta {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--banner-accent);
  font-weight: 700;
  text-decoration: none;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid color-mix(in srgb, var(--banner-accent) 28%, transparent);
  transition: background 0.15s ease, border-color 0.15s ease;
}
.updates-banner__cta:hover {
  background: #fff;
  border-color: color-mix(in srgb, var(--banner-accent) 50%, transparent);
}

.updates-banner__nav {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.updates-banner__navbtn {
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid color-mix(in srgb, var(--banner-accent) 22%, transparent);
  color: var(--banner-accent);
  cursor: pointer;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.updates-banner__navbtn:hover {
  background: #fff;
  border-color: color-mix(in srgb, var(--banner-accent) 50%, transparent);
}
.updates-banner__count {
  font-size: 0.74rem;
  font-weight: 700;
  font-feature-settings: 'tnum';
  color: var(--zebu-text-muted);
  min-width: 32px;
  text-align: center;
}

@media (max-width: 720px) {
  .updates-banner__body,
  .updates-banner__sep { display: none; }
  .updates-banner__inner { gap: 10px; padding: 8px 14px; }
}
</style>
