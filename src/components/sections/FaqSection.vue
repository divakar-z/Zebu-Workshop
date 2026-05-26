<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const items = computed(() => content.faqs)
</script>

<template>
  <section id="faq" class="zebu-section zebu-section--cream">
    <v-container>
      <v-row align="start">
        <v-col cols="12" md="5" class="reveal">
          <span class="zebu-eyebrow">FAQ</span>
          <h2 class="zebu-heading">Common questions.</h2>
          <p class="zebu-subheading mt-4">
            Can't find what you're looking for? Drop us a note at the register section below.
          </p>
        </v-col>

        <v-col cols="12" md="7" class="reveal" style="--reveal-delay: 100ms;">
          <v-expansion-panels variant="accordion" flat class="faq-panels">
            <v-expansion-panel v-for="(item, i) in items" :key="i" elevation="0">
              <v-expansion-panel-title class="font-weight-medium">{{ item.q }}</v-expansion-panel-title>
              <v-expansion-panel-text class="text-muted">{{ item.a }}</v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.faq-panels :deep(.v-expansion-panel) {
  background: transparent;
  border-bottom: 1px solid var(--zebu-cream-strong);
  border-radius: 0;
}
.faq-panels :deep(.v-expansion-panel:first-child) {
  border-top: 1px solid var(--zebu-cream-strong);
}
.faq-panels :deep(.v-expansion-panel-title) {
  font-size: 1.05rem;
  padding-block: 22px;
}
</style>
