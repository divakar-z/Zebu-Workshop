<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { useDisplay } from 'vuetify'
import BrandLogo from '@/components/layout/BrandLogo.vue'
import { useJoinDialog } from '@/composables/useJoinDialog'

const { open: openJoin } = useJoinDialog()

const DEMAT_URL = 'https://oa.zebuetrade.com/'
const drawer = ref(false)
const scrolled = ref(false)
const display = useDisplay()
const drawerWidth = computed(() => (display.mdAndUp.value ? 380 : display.width.value))

const nav = [
  { label: 'Workshops', href: '/#upcoming' },
  { label: 'Webinars', href: '/#webinars' },
  // { label: 'Why Zebu', href: '/#why' },
  { label: 'Mentors', href: '/#mentors' },
  { label: 'Reviews', href: '/#voices' },
  { label: 'FAQ', href: '/#faq' },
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
    <v-container class="d-flex align-center zebu-header-container">
      <a href="/" class="header-logo" aria-label="Zebu Workshops home">
        <BrandLogo :width="96" :height="52" />
      </a>
      <nav class="d-none d-md-flex align-center header-nav" style="margin-left: 24px;">
        <template v-for="item in nav" :key="item.to || item.href">
          <router-link
            v-if="item.to"
            :to="item.to"
            class="header-link"
          >{{ item.label }}</router-link>
          <a
            v-else
            :href="item.href"
            class="header-link"
          >{{ item.label }}</a>
        </template>
      </nav>
      <v-spacer />
      <div class="d-none d-md-flex align-center header-ctas">
        <v-btn
          variant="outlined"
          height="34"
          color="#2A2A2A"
          style="border: 2px solid #1E1E1E !important;font-weight: 70;"
          class="rounded-pill text-capitalize header-cta header-cta--ghost"
          @click="openJoin"
        ><span>Join now</span></v-btn>
        <v-btn
          color="#2A2A2A"
          variant="flat"
          height="34"
          elevation="0"
          class="rounded-pill text-none header-cta header-cta--solid"
          :href="DEMAT_URL"
          target="_blank"
          rel="noopener"
        ><span class="white--text font-weight-light">Open Demat Account</span></v-btn>
      </div>
      <v-btn
        class="d-md-none"
        :icon="drawer ? 'mdi-close' : 'mdi-menu'"
        variant="text"
        :aria-label="drawer ? 'Close menu' : 'Open menu'"
        @click="drawer = !drawer"
      />
    </v-container>
  </v-app-bar>

  <v-navigation-drawer
    v-model="drawer"
    location="right"
    temporary
    :width="drawerWidth"
    class="zebu-drawer"
  >
    <v-divider />
    <div class="drawer-cta-row">
      <v-btn
        variant="outlined"
        height="44"
        color="#2A2A2A"
        style="border: 2px solid #1E1E1E !important; font-weight: 70;"
        class="rounded-pill text-capitalize header-cta header-cta--ghost drawer-cta-btn"
        @click="drawer = false; openJoin()"
      ><span>Join now</span></v-btn>
      <v-btn
        color="#2A2A2A"
        variant="flat"
        height="44"
        elevation="0"
        class="rounded-pill text-none header-cta header-cta--solid drawer-cta-btn"
        :href="DEMAT_URL"
        target="_blank"
        rel="noopener"
        @click="drawer = false"
      ><span class="white--text font-weight-light">Open Demat</span></v-btn>
    </div>
    <v-list nav class="drawer-list">
      <template v-for="item in nav" :key="item.to || item.href">
        <v-list-item
          :to="item.to"
          :href="item.href"
          :title="item.label"
          class="drawer-item"
          @click="drawer = false"
        />
        <v-divider />
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
.zebu-header {
  border-bottom: 1px solid transparent;
  box-shadow: 0 1px 2px rgba(22, 35, 66, 0.04), 0 2px 8px rgba(22, 35, 66, 0.05);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}
.zebu-header.is-scrolled {
  border-bottom-color: var(--zebu-border);
  box-shadow: 0 2px 4px rgba(22, 35, 66, 0.06), 0 4px 14px rgba(22, 35, 66, 0.08);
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
  font-weight: 700;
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
  font-size: 1rem;
  font-weight: 50;
  color: var(--zebu-text);
  padding: 8px 12px;
  border-radius: 6px;
  transition: color 0.15s ease, background 0.15s ease;
}
.header-link:hover {
  color: var(--zebu-primary);
}
.header-link.router-link-active,
.header-link.router-link-exact-active {
  /* color: var(--zebu-primary);
  font-weight: 60; */
}

.zebu-header-container {
  padding: 0 16px;
}
@media (min-width: 600px) {
  .zebu-header-container { padding: 0 24px; }
}
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  min-height: 68px;
}
.drawer-title {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}
.drawer-list {
  padding: 12px 8px;
}
.drawer-item {
  margin-bottom: 4px;
  border-radius: 8px;
  font-weight: 500;
}
.drawer-cta {
  padding: 8px 8px 4px;
}

.header-ctas { gap: 12px; }
.header-cta {
  letter-spacing: 0.01em !important;
  font-size: 0.89rem;
  min-width: 0 !important;
  padding: 0 16px !important;
}
.header-cta--ghost {
  color: #2A2A2A !important;
  border: 1px solid #2A2A2A !important;
  background: transparent !important;
}
.header-cta--ghost :deep(.v-btn__overlay) { background: #2A2A2A; }
.header-cta--ghost:hover :deep(.v-btn__overlay) { opacity: 0.06; }
.header-cta--solid :deep(.v-btn__overlay) { background: #ffffff; }
.header-cta--solid:hover :deep(.v-btn__overlay) { opacity: 0.12; }
.header-cta--solid span { color: #ffffff !important; }
.drawer-ghost-btn {
  color: #2A2A2A !important;
  border: 1px solid #2A2A2A !important;
}
.zebu-drawer {
  max-width: 100vw !important;
}
@media (max-width: 600px) {
  .zebu-drawer :deep(.v-navigation-drawer__content),
  .zebu-drawer {
    width: 100vw !important;
  }
}
.drawer-cta-row {
  display: flex;
  gap: 10px;
  padding: 16px 16px 12px;
}
.drawer-cta-btn {
  flex: 1 1 0;
  min-width: 0 !important;
}
.drawer-list {
  padding: 4px 0 12px;
}
.drawer-item {
  border-radius: 0 !important;
  padding: 16px 20px !important;
  min-height: 56px;
  margin: 0 !important;
}
.drawer-item :deep(.v-list-item-title) {
  font-size: 1.0625rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em;
}
</style>
