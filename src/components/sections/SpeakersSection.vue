<script setup>
import { computed } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const speakers = computed(() => content.speakers)

const blueAccents = ['#0B5FFF', '#6EA0FF', '#0B1F4D', '#3B82F6', '#1E40AF']
</script>

<template>
  <section id="mentors" class="zebu-section speakers">
    <v-container>
      <v-row class="section-head" align="end">
        <v-col cols="12" md="7" class="reveal">
          <span class="zebu-eyebrow">Speakers &amp; mentors</span>
          <h2 class="zebu-heading">Learn from traders, not content creators.</h2>
        </v-col>
        <v-col cols="12" md="5" class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            Our roster is curated. Every speaker has years of live market experience and verified track records.
          </p>
        </v-col>
      </v-row>

      <v-row>
        <v-col v-for="(s, i) in speakers" :key="s.id" cols="12" sm="6" md="3">
          <article class="speaker-card reveal" :style="`--reveal-delay: ${i * 70}ms;`">
            <div class="speaker-head">
              <div class="speaker-avatar" :style="{ background: blueAccents[i % blueAccents.length] }">{{ s.initials }}</div>
              <div class="speaker-years">{{ s.experienceYears }} yrs</div>
            </div>
            <h3 class="speaker-name">{{ s.name }}</h3>
            <div class="speaker-role">{{ s.role }}</div>
            <p class="speaker-bio">{{ s.bio }}</p>
            <div class="speaker-tags">
              <span v-for="t in s.tags" :key="t" class="speaker-tag">{{ t }}</span>
            </div>
          </article>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.speakers {
  background: var(--zebu-surface);
  border-top: 1px solid var(--zebu-border);
}

.section-head { margin-bottom: 32px; }

.speaker-card {
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-border);
  border-radius: var(--zebu-radius-lg);
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.speaker-card:hover {
  border-color: rgba(11, 95, 255, 0.35);
  transform: translateY(-2px);
}

.speaker-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
}

.speaker-avatar {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.92rem;
  color: #fff;
  letter-spacing: 0.02em;
}

.speaker-years {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
  font-feature-settings: 'tnum';
}

.speaker-name {
  font-size: 0.98rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
}

.speaker-role {
  margin-top: 3px;
  font-size: 0.85rem;
  color: var(--zebu-primary);
  font-weight: 500;
}

.speaker-bio {
  margin-top: 14px;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--zebu-text-muted);
}

.speaker-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 20px;
}
.speaker-tag {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  padding: 4px 8px;
  border: 1px solid var(--zebu-border);
  border-radius: 4px;
  color: var(--zebu-text-muted);
  background: var(--zebu-cream);
  font-feature-settings: 'tnum';
}
</style>
