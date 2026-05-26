<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const items = computed(() => content.testimonials || [])

function initials(name) {
  if (!name) return ''
  return name
    .replace(/\.$/, '')
    .split(/\s+/)
    .map(p => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

const accents = ['#0B5FFF', '#6EA0FF', '#0B1F4D', '#3B82F6', '#1E40AF']
</script>

<template>
  <section id="voices" class="zebu-section testimonials">
    <v-container>
      <v-row class="section-head" align="end">
        <v-col cols="12" md="7" class="reveal">
          <span class="zebu-eyebrow">Student feedback</span>
          <h2 class="zebu-heading">What traders say after the session ends.</h2>
        </v-col>
        <v-col cols="12" md="5" class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            Honest reviews from traders who took a Zebu workshop, traded what they learned,
            and came back with the result.
          </p>
        </v-col>
      </v-row>

      <div v-if="items.length" class="t-grid">
        <article v-for="(t, i) in items" :key="i" class="t-card reveal" :style="`--reveal-delay: ${i * 80}ms;`">
          <div class="t-stars" aria-label="5 out of 5">
            <v-icon v-for="n in (t.rating || 5)" :key="n" size="16" color="#F5A524">mdi-star</v-icon>
          </div>

          <p class="t-quote">
            <span class="t-mark" aria-hidden="true">“</span>{{ t.quote }}
          </p>

          <footer class="t-foot">
            <div class="t-avatar" :style="{ background: accents[i % accents.length] }">{{ initials(t.name) }}</div>
            <div class="t-meta">
              <div class="t-name">{{ t.name }}</div>
              <div class="t-sub">{{ t.city }} · Trader since {{ t.since }}</div>
            </div>
          </footer>
        </article>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.testimonials {
  background: var(--zebu-cream);
  border-top: 1px solid var(--zebu-cream-strong);
}

.section-head { margin-bottom: 32px; }

.t-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
@media (max-width: 960px) {
  .t-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .t-grid { grid-template-columns: 1fr; }
}

.t-card {
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-cream-strong);
  border-radius: var(--zebu-radius-lg);
  padding: 28px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.t-card:hover {
  border-color: rgba(11, 95, 255, 0.32);
  transform: translateY(-2px);
}

.t-stars {
  display: inline-flex;
  gap: 2px;
  margin-bottom: 18px;
}

.t-quote {
  font-size: 1.02rem;
  line-height: 1.6;
  color: var(--zebu-text);
  font-weight: 500;
  letter-spacing: -0.005em;
  flex-grow: 1;
}

.t-mark {
  display: inline-block;
  font-size: 1.3rem;
  line-height: 0;
  color: var(--zebu-primary);
  font-weight: 700;
  margin-right: 2px;
  vertical-align: -2px;
}

.t-foot {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid var(--zebu-border);
}

.t-avatar {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.02em;
  flex-shrink: 0;
}

.t-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--zebu-text);
  letter-spacing: -0.01em;
}

.t-sub {
  font-size: 0.8rem;
  color: var(--zebu-text-muted);
  margin-top: 2px;
}
</style>
