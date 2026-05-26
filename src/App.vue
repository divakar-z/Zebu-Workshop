<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useContentStore } from '@/stores/content'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'

const content = useContentStore()

let observer = null
let mutationObserver = null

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
})

onBeforeUnmount(() => {
  observer?.disconnect()
  mutationObserver?.disconnect()
})
</script>

<template>
  <v-app>
    <AppHeader />
    <v-main>
      <router-view />
    </v-main>
    <AppFooter />
  </v-app>
</template>
