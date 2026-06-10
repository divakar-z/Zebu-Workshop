<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const items = computed(() => content.faqs)
</script>

<template>
  <section id="faq" class="zebu-section ">
    <v-container>
      <div class="faq-head reveal">
        <h2 class="zebu-heading">Frequently Asked Questions</h2>
        <p class="zebu-subheading mt-n2">
          Questions on your mind? Don't worry we have the answers!
        </p>
      </div>

      <div class="faq-list reveal" style="--reveal-delay: 100ms;">
        <v-expansion-panels variant="accordion" flat class="faq-panels">
          <v-expansion-panel v-for="(item, i) in items" :key="i" elevation="0">
            <v-expansion-panel-title>{{ item.q }}</v-expansion-panel-title>
            <v-expansion-panel-text class="faq-answer">{{ item.a }}</v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.faq-head {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 40px;
}
.faq-head .zebu-heading,
.faq-head .zebu-subheading {
  margin-left: auto;
  margin-right: auto;
}
@media (max-width: 600px) {
  .faq-head { margin-bottom: 24px; padding-inline: 8px; }
}

.faq-list {
  width: 80%;
  margin: auto;
}

.faq-panels :deep(.v-expansion-panel) {
  background: transparent;
  border-bottom: 1px solid var(--zebu-cream-strong);
  border-radius: 0;
}
.faq-panels :deep(.v-expansion-panel-title) {
  font-family: 'tenon', var(--zebu-font, sans-serif);
  font-size: 1.1rem;
  font-weight: 70;
  color: var(--zebu-text);
  padding-block: 24px;
  min-height: 0;
}
.faq-panels :deep(.v-expansion-panel-title__overlay) {
  display: none;
}
.faq-panels :deep(.v-expansion-panel-title__icon .v-icon) {
  color: var(--zebu-text);
  font-size: 22px;
}
.faq-answer {
  font-family: 'tenon', var(--zebu-font, sans-serif);
  font-size: 1.1100rem;
  padding-left: 20px;
  line-height: 1.7;
  color: var(--zebu-text);
}

@media (max-width: 960px) {
  .faq-list { width: 100%; }
  .faq-panels :deep(.v-expansion-panel-title) { font-size: 18px; padding-block: 20px; }
  .faq-answer { font-size: 17px; line-height: 1.6; padding-left: 16px; }
}
@media (max-width: 600px) {
  .faq-panels :deep(.v-expansion-panel-title) { font-size: 17px; padding-block: 18px; }
  .faq-answer { font-size: 16px; line-height: 1.6; padding-left: 12px; }
}
</style>
