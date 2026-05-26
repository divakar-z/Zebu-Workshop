<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const items = computed(() => content.whyZebu)
</script>

<template>
  <section id="why" class="zebu-section zebu-section--cream">
    <v-container>
      <v-row class="section-head" align="end">
        <v-col cols="12" md="7" class="reveal">
          <span class="zebu-eyebrow">Why Zebu</span>
          <h2 class="zebu-heading">Six things that make our workshops different.</h2>
        </v-col>
        <v-col cols="12" md="5" class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            We're a SEBI-registered broker that's been in the markets since 2013.
            The people teaching are the same people executing.
          </p>
        </v-col>
      </v-row>

      <v-row>
        <v-col v-for="(item, i) in items" :key="i" cols="12" sm="6" md="4">
          <article class="reason-card reveal" :style="`--reveal-delay: ${i * 70}ms;`">
            <div class="reason-icon">
              <v-icon size="22">{{ item.icon || 'mdi-circle-small' }}</v-icon>
            </div>
            <div class="reason-num">{{ String(i + 1).padStart(2, '0') }}</div>
            <h3 class="reason-title">{{ item.title }}</h3>
            <p class="reason-body">{{ item.body }}</p>
          </article>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.section-head { margin-bottom: 32px; }

.reason-card {
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-cream-strong);
  border-radius: var(--zebu-radius-lg);
  padding: 28px;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.reason-card:hover {
  border-color: rgba(11, 95, 255, 0.35);
  transform: translateY(-2px);
}

.reason-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--zebu-primary-soft);
  color: var(--zebu-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
}
.reason-card:hover .reason-icon {
  transform: scale(1.08) rotate(-3deg);
  background: var(--zebu-primary);
  color: #fff;
}

.reason-num {
  position: absolute;
  top: 28px;
  right: 28px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--zebu-text-muted);
  font-feature-settings: 'tnum';
}

.reason-title {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
}

.reason-body {
  margin-top: 10px;
  font-size: 0.92rem;
  line-height: 1.65;
  color: var(--zebu-text-muted);
}
</style>
