<script setup>
import works1 from '@/assets/svg/works1.png'
import works2 from '@/assets/svg/works2.png'
import works3 from '@/assets/svg/works3.png'
import works4 from '@/assets/svg/works4.png'

const steps = [
  {
    title: 'Experience a free webinar',
    body: 'Sit in on a live session to see how our mentors teach and the kind of trades we work through.',
    image: works1,
  },
  {
    title: 'Enroll in a workshop',
    body: 'Pick a workshop that matches your level and goals — options, technical, algo or risk.',
    image: works2,
  },
  {
    title: 'Learn with a working trader',
    body: 'Practical examples, market analysis, Q&A, and downloadable templates you can use the same week.',
    image: works3,
  },
  {
    title: 'Apply your learning',
    body: 'Apply what you learned with our Mynt + Zebu Algo stack. Your mentor stays available for follow-up.',
    image: works4,
  },
]
</script>

<template>
  <section id="how" class="zebu-section how py-12 py-md-16" aria-labelledby="how-heading">
    <v-container>
      <div class="how-panel">
        <div class="section-head">
          <div class="reveal">
            <span class="zebu-eyebrow">How it works</span>
            <h2 id="how-heading" class="zebu-heading">From your first webinar to your first live trade.</h2>
          </div>
          <div class="reveal" style="--reveal-delay: 80ms;">
            <p class="zebu-subheading">
              A clear, four-step path designed for traders who want structure, not a 40-hour course they'll never finish.
            </p>
          </div>
        </div>

        <div class="step-list" role="list">
          <article
            v-for="(s, i) in steps"
            :key="i"
            class="step-card reveal"
            :style="`--reveal-delay: ${i * 80}ms;`"
            role="listitem"
          >
            <div class="step-head">
              <div class="step-img-wrap">
                <img class="step-img" :src="s.image" :alt="s.title" />
              </div>
              <div class="step-meta">
                <h3 class="step-title">{{ s.title }}</h3>
                <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
              </div>
            </div>
            <div class="step-body">
              <p class="step-text">{{ s.body }}</p>
            </div>
          </article>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.how { background: var(--zebu-surface);
margin-top: -60px; }
@media (max-width: 600px) {
  .how { margin-top: -20px; }
}

.how-panel {
  background: #E8ECF0;
  border-radius: 24px;
  padding: 56px 48px;
}
@media (max-width: 960px) {
  .how { padding-left: 0 !important; padding-right: 0 !important; }
  .how :deep(.v-container) { padding-left: 0; padding-right: 0; max-width: 100%; }
  .how-panel { padding: 28px 18px; border-radius: 0; }
}
@media (max-width: 600px) {
  .how-panel { padding: 24px 16px; }
}

.section-head { margin-bottom: 32px; }

.step-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
@media (max-width: 960px) {
  .step-list { grid-template-columns: repeat(2, 1fr); }
}

.step-card {
  background: #fff;
  border: none;
  border-radius: 20px;
  padding: 24px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: background-color 0.2s ease;
}
.step-card:hover {
  background-color: #FAFBFD;
}

.step-head {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid #EBEEF0;
}

.step-img-wrap {
  width: 100%;
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F4F6FA;
  border-radius: 14px;
  overflow: hidden;
}

.step-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.step-label {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}

.step-img {
  max-width: 95%;
  max-height: 95%;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: hue-rotate(-28deg) saturate(1.15);
}

.step-num {
  font-family: var(--zebu-font-secondary);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--zebu-primary);
  font-feature-settings: 'tnum';
}

.step-title {
  font-family: var(--zebu-font-secondary);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  margin: 0;
}

.step-text {
  padding-bottom: 20px;
  margin: 8px 0 0;
  font-size: 0.99rem;
  line-height: 1.55;
  color: #444;
}

@media (max-width: 960px) {
  .step-img-wrap { height: 160px; }
  .step-title { font-size: 22px; line-height: 1.3; }
  .step-num { font-size: 26px; }
  .step-text { font-size: 18px; line-height: 1.55; }
}

@media (max-width: 600px) {
  .step-list { grid-template-columns: 1fr; gap: 12px; }
  .step-card { padding: 18px 16px; min-height: 0; gap: 12px; }
  .step-head { padding-bottom: 12px; gap: 12px; }
  .step-img-wrap { height: 180px; border-radius: 12px; }
  .step-title { font-size: 20px; line-height: 1.3; }
  .step-num { font-size: 24px; }
  .step-text { font-size: 17px; line-height: 1.55; }
}
</style>
