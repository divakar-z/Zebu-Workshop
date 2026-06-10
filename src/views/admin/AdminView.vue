<script setup>
import { onMounted, ref, computed } from 'vue'
import { useContentStore } from '@/stores/content'
import BannersPanel from '@/components/admin/BannersPanel.vue'
import WorkshopsPanel from '@/components/admin/WorkshopsPanel.vue'
import WebinarsPanel from '@/components/admin/WebinarsPanel.vue'
import HighlightsPanel from '@/components/admin/HighlightsPanel.vue'
import SpeakersPanel from '@/components/admin/SpeakersPanel.vue'
import FeedbackPanel from '@/components/admin/FeedbackPanel.vue'
import RegistrationsPanel from '@/components/admin/RegistrationsPanel.vue'
import DashboardPanel from '@/components/admin/DashboardPanel.vue'

const content = useContentStore()
onMounted(() => content.loadAll())

const nav = [
  { key: 'dashboard',     label: 'Dashboard',     icon: 'mdi-view-dashboard-outline', comp: null },
  { key: 'registrations', label: 'Registrations', icon: 'mdi-account-multiple-plus-outline', comp: RegistrationsPanel },
  { key: 'banners',       label: 'Banners',       icon: 'mdi-bullhorn-outline',       comp: BannersPanel },
  { key: 'workshops',     label: 'Workshops',     icon: 'mdi-school-outline',         comp: WorkshopsPanel },
  { key: 'webinars',      label: 'Webinars',      icon: 'mdi-video-outline',          comp: WebinarsPanel },
  { key: 'highlights',    label: 'Highlights',    icon: 'mdi-play-circle-outline',    comp: HighlightsPanel },
  { key: 'speakers',      label: 'Speakers',      icon: 'mdi-account-tie-outline',    comp: SpeakersPanel },
  { key: 'feedback',      label: 'Feedback',      icon: 'mdi-comment-quote-outline',  comp: FeedbackPanel },
]

const active = ref('dashboard')
const activeNav = computed(() => nav.find((n) => n.key === active.value) || nav[0])
</script>

<template>
  <div class="adm">
    <header class="adm-top">
      <div class="adm-top__inner">
        <div class="adm-top__brand">
          <div class="adm-top__logo">Z</div>
          <span class="adm-top__name">Zebu Admin</span>
        </div>
        <nav class="adm-top__nav" aria-label="Admin sections">
          <button
            v-for="item in nav"
            :key="item.key"
            class="adm-topitem"
            :class="{ 'is-active': active === item.key }"
            :aria-current="active === item.key ? 'page' : undefined"
            @click="active = item.key"
          >
            <v-icon size="16">{{ item.icon }}</v-icon>
            <span>{{ item.label }}</span>
          </button>
        </nav>
        <div class="adm-top__right">
          <a class="adm-top__link" href="/" target="_blank" rel="noopener">View site</a>
          <div class="adm-top__user">MK</div>
        </div>
      </div>
    </header>

    <section class="adm-main">
      <header v-if="active !== 'dashboard'" class="adm-page">
        <div class="adm-page__txt">
          <div class="adm-page__eyebrow">Overview</div>
          <h1>{{ activeNav.label }}</h1>
        </div>
      </header>

      <div class="adm-body">
        <DashboardPanel v-if="active === 'dashboard'" @navigate="(k) => active = k" />
        <component v-else :is="activeNav.comp" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.adm {
  min-height: 100vh;
  font-family: 'tenon';
  background: #F4F6FA;
  color: #1F2937;
}

/* ---------- Top bar ---------- */
.adm-top {
  background: #FFFFFF;
  border-bottom: 1px solid #E5E8F0;
  position: sticky;
  top: 0;
  z-index: 5;
}
.adm-top__inner {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 10px 28px;
  max-width: 1400px;
  margin: 0 auto;
}
.adm-top__brand {
  display: flex; align-items: center; gap: 10px;
  flex-shrink: 0;
}
.adm-top__logo {
  width: 28px; height: 28px;
  background: linear-gradient(135deg, #6366F1 0%, #2563EB 50%, #0EA5E9 100%);
  color: #fff;
  display: inline-flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 14px;
}
.adm-top__name { color: #0B1F4D; font-weight: 700; font-size: 1.1rem; }

.adm-top__nav {
  display: flex; align-items: center; gap: 4px;
  flex: 1;
}
.adm-topitem {
  display: inline-flex; align-items: center; gap: 6px;
  background: transparent; border: none;
  color: #6B7280;
  padding: 10px 14px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  position: relative;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
}
.adm-topitem:hover { color: #0B1F4D; }
.adm-topitem.is-active {
  color: #0B1F4D;
  border-bottom-color: #2563EB;
}
.adm-topitem :deep(.v-icon) { opacity: 0.7; }
.adm-topitem.is-active :deep(.v-icon) { opacity: 1; color: #2563EB; }

.adm-top__right {
  display: flex; align-items: center; gap: 14px;
  flex-shrink: 0;
}
.adm-top__link {
  color: #6B7280; font-size: 0.95rem; text-decoration: none; font-weight: 500;
}
.adm-top__link:hover { color: #0B1F4D; }
.adm-top__user {
  width: 32px; height: 32px; border-radius: 999px;
  background: linear-gradient(135deg, #F59E0B 0%, #E11D48 60%, #8B5CF6 100%);
  color: #fff; font-weight: 700; font-size: 0.74rem;
  display: inline-flex; align-items: center; justify-content: center;
}

/* ---------- Main ---------- */
.adm-main {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px 28px 56px;
}
.adm-page {
  display: flex; align-items: flex-end; justify-content: space-between;
  gap: 14px;
  margin-bottom: 22px;
}
.adm-page__eyebrow {
  font-size: 0.82rem; font-weight: 700;
  color: #8A95AC;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  margin-bottom: 6px;
}
.adm-page__txt h1 {
  font-size: 1.85rem; font-weight: 700; margin: 0; letter-spacing: -0.02em;
  color: #0B1F4D;
}

/* ---------- Stat tiles ---------- */
.adm-stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 14px;
}
.adm-stat {
  background: #FFFFFF;
  border: 1px solid #E5E8F0;
  padding: 18px 18px;
  display: flex; flex-direction: column; gap: 10px;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}
.adm-stat:hover {
  border-color: #2563EB;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.08);
}
.adm-stat__label {
  font-size: 0.86rem; color: #6B7280; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.08em;
}
.adm-stat__value {
  font-size: 2.2rem; font-weight: 700;
  letter-spacing: -0.02em;
  color: #0B1F4D;
  line-height: 1;
}

@media (max-width: 800px) {
  .adm-top__inner { padding: 10px 14px; gap: 14px; }
  .adm-top__nav { overflow-x: auto; }
  .adm-top__link { display: none; }
  .adm-main { padding: 18px 14px 40px; }
}
</style>

<style>
/* ====== Force tenon across the admin shell + teleported dialogs ====== */
.adm,
.adm *,
.adm-dialog,
.adm-dialog * {
  font-family: 'tenon' !important;
}
.adm .v-btn,
.adm-dialog .v-btn,
.adm .v-field input,
.adm .v-field textarea,
.adm .v-field .v-select__selection,
.adm-dialog .v-field input,
.adm-dialog .v-field textarea,
.adm-dialog .v-field .v-select__selection,
.adm .v-data-table,
.adm .v-data-table th,
.adm .v-data-table td,
.adm .v-chip,
.adm-dialog .v-chip,
.adm .v-label,
.adm-dialog .v-label,
.adm .v-list,
.adm-dialog .v-list,
.adm .v-list-item,
.adm-dialog .v-list-item {
  font-family: 'tenon' !important;
}
/* keep monospace where intentional */
.adm .adm-version__code,
.adm code,
.adm-dialog code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; }

/* ====== Global admin dialog styling (non-scoped) ======
   Dialogs teleport to body, so styles must not be scoped. */
.adm-dialog .v-overlay__scrim {
  background: #0B1F4D !important;
  opacity: 0.55 !important;
  backdrop-filter: blur(2px);
}
.adm-dialog .v-overlay__content > .v-card {
  border-radius: 0 !important;
  box-shadow: -8px 0 32px rgba(11, 31, 77, 0.08) !important;
  border-left: 1px solid #E5E8F0;
  overflow: hidden;
  background: #FFFFFF;
  font-family: 'tenon';
}

/* === Right-side slide-in panel for Add / Edit dialogs === */
.adm-dialog--side .v-overlay__content {
  position: fixed !important;
  top: 16px !important;
  right: 16px !important;
  bottom: 16px !important;
  left: auto !important;
  margin: 0 !important;
  width: min(880px, calc(100vw - 32px)) !important;
  max-width: none !important;
  max-height: none !important;
  align-items: stretch !important;
  justify-content: stretch !important;
  display: flex !important;
}
.adm-dialog--side .v-overlay__content > .v-card {
  width: 100% !important;
  height: 100% !important;
  display: flex;
  flex-direction: column;
  border-radius: 0 !important;
}

/* Slide from right transition */
.adm-side-enter-active,
.adm-side-leave-active {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}
.adm-side-enter-from,
.adm-side-leave-to {
  transform: translateX(24px);
  opacity: 0;
}

/* Make the body inside the side panel grow to fill */
.adm-dialog--side .adm-dialog__body {
  flex: 1 1 auto;
  max-height: none;
}
.adm-dialog--side .adm-dialog__head { flex: 0 0 auto; }
.adm-dialog--side .adm-dialog__foot { flex: 0 0 auto; }

@media (max-width: 720px) {
  .adm-dialog--side .v-overlay__content {
    top: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100vw !important;
  }
  .adm-dialog--side .v-overlay__content > .v-card {
    border-radius: 0 !important;
  }
}

.adm-dialog__head {
  padding: 16px 28px 14px;
  border-bottom: 1px solid #E8ECF2;
  background: #FFFFFF;
}
.adm-dialog__title {
  font-size: 1rem;
  font-weight: 700;
  color: #1F2937;
  letter-spacing: 0;
  margin: 0;
}
.adm-dialog__sub { display: none; }

.adm-dialog__body {
  padding: 18px 28px 12px;
  max-height: 65vh;
  overflow-y: auto;
  background: #FFFFFF;
}

.adm-section {
  margin-top: 0;
  padding: 14px 0 2px;
  border-top: 1px solid #EEF1F7;
}
.adm-section:first-child {
  padding-top: 2px;
  border-top: none;
}
.adm-section__title {
  font-size: 0.82rem;
  font-weight: 700;
  color: #1F2937;
  margin: 0 0 12px;
}
.adm-section__sub { display: none; }

/* Form field label above input */
.adm-field { margin-bottom: 12px; }
.adm-field__label {
  display: block;
  font-size: 0.72rem;
  font-weight: 500;
  color: #6B7280;
  margin-bottom: 4px;
  letter-spacing: 0;
}
.adm-field__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
  margin-bottom: 12px;
}
.adm-field__row--3 {
  grid-template-columns: 1fr 1fr 1fr;
}
@media (max-width: 720px) {
  .adm-field__row,
  .adm-field__row--3 { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 480px) {
  .adm-field__row,
  .adm-field__row--3 { grid-template-columns: 1fr; }
}

/* Inputs inside dialog: thin flat borders, 6px radius, light gray */
.adm-dialog .v-field {
  border-radius: 6px !important;
  background: #FFFFFF !important;
  box-shadow: none !important;
}
.adm-dialog .v-field__outline__start {
  border-radius: 6px 0 0 6px !important;
}
.adm-dialog .v-field__outline__end {
  border-radius: 0 6px 6px 0 !important;
}
.adm-dialog .v-field__outline__start,
.adm-dialog .v-field__outline__end,
.adm-dialog .v-field__outline__notch::before,
.adm-dialog .v-field__outline__notch::after {
  border-color: #DDE2EA !important;
  border-width: 1px !important;
  opacity: 1 !important;
}
.adm-dialog .v-field--focused .v-field__outline__start,
.adm-dialog .v-field--focused .v-field__outline__end,
.adm-dialog .v-field--focused .v-field__outline__notch::before,
.adm-dialog .v-field--focused .v-field__outline__notch::after {
  border-color: #2563EB !important;
  border-width: 1px !important;
}

/* Hide the default v-text-field floating label since we use external labels */
.adm-dialog .adm-field .v-field--variant-outlined .v-label.v-field-label {
  display: none;
}
.adm-dialog .adm-field .v-field__input {
  padding-top: 7px;
  padding-bottom: 7px;
  min-height: 34px;
  font-size: 0.82rem;
  color: #1F2937;
}
.adm-dialog .adm-field .v-field__input::placeholder,
.adm-dialog .adm-field .v-field__input input::placeholder {
  color: #9AA4B2 !important;
  opacity: 1;
}
.adm-dialog .adm-field .v-text-field .v-input__details,
.adm-dialog .adm-field .v-input__details { display: none !important; }

/* Footer — minimal, right-aligned, link-style buttons */
.adm-dialog__foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 28px;
  border-top: 1px solid #E8ECF2;
  background: #FFFFFF;
}
.adm-dialog__foot .v-btn {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.85rem;
  height: 34px !important;
  min-width: 0 !important;
}

.adm-btn-discard {
  border: none !important;
  background: transparent !important;
  color: #6B7280 !important;
  font-weight: 500;
  padding: 0 14px !important;
  border-radius: 6px !important;
  box-shadow: none !important;
}
.adm-btn-discard:hover { background: #F3F4F6 !important; }
.adm-btn-save {
  background: #2563EB !important;
  color: #FFFFFF !important;
  font-weight: 700;
  padding: 0 18px !important;
  border-radius: 6px !important;
  box-shadow: none !important;
}
.adm-btn-save:hover { background: #1D4FD7 !important; }

/* Destructive button */
.adm-btn-danger {
  background: linear-gradient(90deg, #F43F5E 0%, #E11D48 100%) !important;
  color: #FFFFFF !important;
  font-weight: 700;
  padding: 0 22px;
  border-radius: 0 !important;
  box-shadow: none !important;
}

/* Confirm dialog */
.adm-confirm__body {
  padding: 26px 26px 18px;
  text-align: center;
}
.adm-confirm__icon {
  width: 52px; height: 52px;
  display: inline-flex; align-items: center; justify-content: center;
  margin-bottom: 14px;
}
.adm-confirm__icon.is-danger {
  background: linear-gradient(135deg, #F43F5E 0%, #E11D48 100%);
}
.adm-confirm__icon.is-primary {
  background: linear-gradient(135deg, #6366F1 0%, #2563EB 50%, #0EA5E9 100%);
}
.adm-confirm__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #0B1F4D;
  margin: 0 0 6px;
}
.adm-confirm__msg {
  font-size: 0.86rem;
  color: #6B7280;
  margin: 0;
  line-height: 1.55;
}
.adm-confirm__item {
  display: block;
  margin-top: 6px;
  color: #0B1F4D;
  font-weight: 700;
}

/* ====== Table polish (applies to every admin panel) ====== */
.adm-card .v-data-table {
  background: #fff;
}
.adm-card .v-data-table__thead,
.adm-card .v-data-table thead {
  position: sticky;
  top: 0;
  z-index: 1;
  background: #F8FAFC;
}
.adm-card .v-data-table thead th {
  background: #F8FAFC !important;
  color: #6B7280 !important;
  font-size: 0.74rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border-bottom: 1px solid #E5E8F0 !important;
}
.adm-card .v-data-table tbody tr {
  transition: background 0.12s ease;
}
.adm-card .v-data-table tbody tr:hover {
  background: #F8FAFC !important;
}
.adm-card .v-data-table tbody td {
  font-size: 0.86rem;
  color: #0B1F4D;
  border-bottom: 1px solid #F1F3F8 !important;
}
/* Hide the built-in pagination footer on every admin table */
.adm-card .v-data-table-footer { display: none !important; }

/* ====== Empty state (use inside panels when items.length === 0) ====== */
.adm-empty {
  padding: 48px 24px;
  text-align: center;
  color: #6B7280;
}
.adm-empty__icon {
  width: 48px; height: 48px;
  background: linear-gradient(135deg, #6366F1 0%, #0EA5E9 100%);
  color: #fff;
  display: inline-flex; align-items: center; justify-content: center;
  margin-bottom: 14px;
}
.adm-empty__title { font-size: 0.95rem; font-weight: 700; color: #0B1F4D; margin: 0 0 4px; }
.adm-empty__msg { font-size: 0.82rem; margin: 0 0 16px; }

/* Permissions-style toggle row */
.adm-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid #F1F3F8;
}
.adm-toggle:first-of-type { border-top: none; }
.adm-toggle__title { font-size: 0.86rem; font-weight: 700; color: #0B1F4D; }
.adm-toggle__sub { font-size: 0.74rem; color: #6B7280; margin-top: 2px; }
</style>
