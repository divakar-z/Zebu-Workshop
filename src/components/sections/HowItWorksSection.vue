<script setup>
const steps = [
  {
    icon: 'mdi-video-outline',
    title: 'Experience a free webinar',
    body: 'Sit in on a live session to see how our mentors teach and the kind of trades we work through.',
  },
  {
    icon: 'mdi-calendar-check-outline',
    title: 'Enrol in a workshop',
    body: 'Pick a workshop that matches your level and goals — options, technical, algo or risk.',
  },
  {
    icon: 'mdi-school-outline',
    title: 'Learn with a working trader',
    body: 'Live theory, real trade logs, Q&A, and downloadable templates you can use the same week.',
  },
  {
    icon: 'mdi-rocket-launch-outline',
    title: 'Implement in real markets',
    body: 'Apply what you learned with our Mynt + Zebu Algo stack. Your mentor stays available for follow-up.',
  },
]
</script>

<template>
  <section id="how" class="zebu-section how">
    <v-container>
      <v-row class="section-head" align="end">
        <v-col cols="12" md="7" class="reveal">
          <span class="zebu-eyebrow">How it works</span>
          <h2 class="zebu-heading">From your first webinar to your first live trade.</h2>
        </v-col>
        <v-col cols="12" md="5" class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            A clear, four-step path designed for traders who want structure — not a 40-hour course they'll never finish.
          </p>
        </v-col>
      </v-row>

      <div class="step-grid">
        <article v-for="(s, i) in steps" :key="i" class="step-card reveal" :style="`--reveal-delay: ${i * 80}ms;`">
          <div class="step-card__head">
            <span class="step-tag">Step {{ i + 1 }}</span>
            <span class="step-num">0{{ i + 1 }}</span>
          </div>
          <div class="step-icon">
            <v-icon size="26">{{ s.icon }}</v-icon>
          </div>
          <h3 class="step-title">{{ s.title }}</h3>
          <p class="step-body">{{ s.body }}</p>
        </article>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.how {
  background: var(--zebu-surface);
  border-top: 1px solid var(--zebu-border);
}

.section-head { margin-bottom: 32px; }

.step-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}
@media (max-width: 960px) {
  .step-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .step-grid { grid-template-columns: 1fr; }
}

.step-card {
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-border);
  border-radius: var(--zebu-radius-lg);
  padding: 26px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.step-card:hover {
  border-color: rgba(11, 95, 255, 0.35);
  transform: translateY(-2px);
}

.step-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.step-tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--zebu-dark);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.step-num {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--zebu-text-muted);
  font-feature-settings: 'tnum';
}

.step-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: var(--zebu-primary-soft);
  color: var(--zebu-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  transition: transform 0.25s ease, background 0.25s ease;
}
.step-card:hover .step-icon {
  transform: scale(1.08) rotate(-3deg);
  background: var(--zebu-primary);
  color: #fff;
}

.step-title {
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
}

.step-body {
  margin-top: 8px;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--zebu-text-muted);
}
</style>
