<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useContentStore } from '@/stores/content'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import UpdatesBanner from '@/components/sections/UpdatesBanner.vue'
import RegisterFormCard from '@/components/sections/RegisterFormCard.vue'
import JoinNowCard from '@/components/sections/JoinNowCard.vue'
import { useRegisterDialog } from '@/composables/useRegisterDialog'
import { useJoinDialog } from '@/composables/useJoinDialog'

const content = useContentStore()
const { isOpen, close } = useRegisterDialog()
const { isOpen: isJoinOpen, close: closeJoin } = useJoinDialog()
const route = useRoute()
const isAdminLayout = computed(() => route.meta?.layout === 'admin')
const isDetailRoute = computed(() => ['workshop-detail', 'webinar-detail'].includes(route.name))

let observer = null
let mutationObserver = null

const showToTop = ref(false)

function onWindowScroll() {
  showToTop.value = window.scrollY > 320
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function observeReveal(root = document) {
  if (!observer) return
  root.querySelectorAll('.reveal:not([data-revealed])').forEach((el) => {
    observer.observe(el)
  })
}

onMounted(async () => {
  await content.loadAll()

  if (typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          entry.target.setAttribute('data-revealed', '')
          observer.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  )

  observeReveal()

  mutationObserver = new MutationObserver(() => observeReveal())
  mutationObserver.observe(document.body, { childList: true, subtree: true })

  onWindowScroll()
  window.addEventListener('scroll', onWindowScroll, { passive: true })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  mutationObserver?.disconnect()
  window.removeEventListener('scroll', onWindowScroll)
})
</script>

<template>
  <v-app>
    <template v-if="isAdminLayout">
      <v-main>
        <router-view />
      </v-main>
    </template>
    <template v-else>
    <AppHeader />
    <v-main>
      <!-- <UpdatesBanner /> -->
      <router-view />
    </v-main>
    <div :class="{ 'app-footer-wrap--detail': isDetailRoute }">
      <AppFooter />
    </div>

    <v-dialog
      v-model="isOpen"
      max-width="960"
      width="92vw"
      scrim="#0B1F4D"
      class="register-dialog"
    >
      <div class="register-dialog__shell">
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          :ripple="false"
          class="register-dialog__close"
          aria-label="Close"
          @click="close"
        />
        <RegisterFormCard />
      </div>
    </v-dialog>

    <v-dialog
      v-model="isJoinOpen"
      max-width="460"
      width="92vw"
      scrim="#0B1F4D"
      class="register-dialog"
    >
      <div class="register-dialog__shell">
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          :ripple="false"
          class="register-dialog__close"
          aria-label="Close"
          @click="closeJoin"
        />
        <JoinNowCard @submitted="setTimeout(closeJoin, 1600)" />
      </div>
    </v-dialog>

    <Transition name="totop-fade">
      <button
        v-show="showToTop && !isDetailRoute"
        type="button"
        class="to-top-fab"
        aria-label="Back to top"
        @click="scrollToTop"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="6 11 12 5 18 11" />
        </svg>
      </button>
    </Transition>
    </template>
  </v-app>
</template>

<style>
/* Push footer above the workshop/webinar detail mobile sticky CTA bar */
@media (max-width: 900px) {
  .app-footer-wrap--detail { padding-bottom: 80px; }
}

/* Register dialog */
.register-dialog .v-overlay__scrim {
  opacity: 0.45 !important;
  backdrop-filter: blur(6px) saturate(120%);
  -webkit-backdrop-filter: blur(6px) saturate(120%);
}
.register-dialog__shell {
  position: relative;
  background: var(--zebu-surface);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(11, 31, 77, 0.32), 0 8px 24px rgba(11, 31, 77, 0.18);
}
@media (max-width: 860px) {
  .register-dialog__shell {
    max-height: 90vh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }
}
.register-dialog__close {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 10;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--zebu-text-muted);
}
.register-dialog__close:hover,
.register-dialog__close:focus,
.register-dialog__close:focus-visible,
.register-dialog__close:active {
  background: transparent !important;
  box-shadow: none !important;
  outline: none !important;
}
.register-dialog__close .v-btn__overlay,
.register-dialog__close .v-btn__underlay,
.register-dialog__close .v-ripple__container {
  display: none !important;
  opacity: 0 !important;
}
.register-dialog__close:hover { color: var(--zebu-text); }

.to-top-fab {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1000;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: var(--zebu-primary, #0b5fff);
  color: #fff;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(11, 16, 32, 0.22);
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}
.to-top-fab:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(11, 16, 32, 0.28);
}
.to-top-fab:focus-visible {
  outline: 2px solid var(--zebu-primary, #0b5fff);
  outline-offset: 3px;
}
.to-top-fab svg { display: block; }

.totop-fade-enter-active,
.totop-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
.totop-fade-enter-from,
.totop-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 600px) {
  .to-top-fab { right: 14px; bottom: 14px; width: 44px; height: 44px; }
}
</style>
