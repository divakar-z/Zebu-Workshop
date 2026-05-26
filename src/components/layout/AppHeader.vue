<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

const drawer = ref(false)
const scrolled = ref(false)

const nav = [
  { label: 'Workshops', href: '#upcoming' },
  { label: 'Why Zebu', href: '#why' },
  { label: 'Mentors', href: '#mentors' },
  { label: 'Reviews', href: '#voices' },
  { label: 'FAQ', href: '#faq' },
]

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <v-app-bar
    flat
    color="background"
    height="68"
    class="zebu-header"
    :class="{ 'is-scrolled': scrolled }"
  >
    <v-container class="d-flex align-center pa-0">
      <a href="/" class="header-logo">
        <v-avatar size="30" color="primary" class="text-white font-weight-bold">Z</v-avatar>
        <span class="header-logo__name">Zebu <span class="header-logo__sub">Workshops</span></span>
      </a>
      <span class="header-demo-chip" title="All content on this page is sample/static data for demo purposes.">
        <span class="header-demo-chip__dot" aria-hidden="true"></span>
        Sample data
      </span>
      <v-spacer />
      <nav class="d-none d-md-flex align-center header-nav">
        <a
          v-for="item in nav"
          :key="item.href"
          :href="item.href"
          class="header-link"
        >{{ item.label }}</a>
      </nav>
      <div class="d-none d-md-flex align-center" style="gap: 8px; margin-left: 20px;">
        <v-btn
          color="primary"
          variant="flat"
          href="#register"
          class="zebu-pill"
          size="default"
        >Reserve seat</v-btn>
      </div>
      <v-btn class="d-md-none" icon="mdi-menu" variant="text" @click="drawer = true" />
    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" location="right" temporary>
    <v-list nav>
      <v-list-item
        v-for="item in nav"
        :key="item.href"
        :href="item.href"
        :title="item.label"
        @click="drawer = false"
      />
      <v-divider class="my-2" />
      <v-list-item>
        <v-btn color="primary" block variant="flat" href="#register" @click="drawer = false">Reserve seat</v-btn>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
.zebu-header {
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.zebu-header.is-scrolled {
  border-bottom-color: var(--zebu-border);
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}
.header-logo__name {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--zebu-text);
}
.header-logo__sub {
  font-weight: 400;
  color: var(--zebu-text-muted);
}

.header-demo-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: 12px;
  padding: 3px 10px;
  background: var(--zebu-primary-soft);
  color: var(--zebu-primary);
  border: 1px solid rgba(11, 95, 255, 0.22);
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: help;
}
.header-demo-chip__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--zebu-primary);
}
@media (max-width: 600px) {
  .header-demo-chip { display: none; }
}

.header-nav {
  display: flex;
  gap: 4px;
}
.header-link {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--zebu-text);
  padding: 8px 12px;
  border-radius: 6px;
  transition: color 0.15s ease, background 0.15s ease;
}
.header-link:hover {
  color: var(--zebu-primary);
  background: rgba(11, 95, 255, 0.06);
}
</style>
