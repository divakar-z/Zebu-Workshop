<script setup>
const lines = [
  { text: 'Real trade logs',         icon: 'mdi-chart-line-variant' },
  { text: 'Live Q&A',                icon: 'mdi-microphone-variant' },
  { text: 'Working-trader mentors',  icon: 'mdi-account-tie' },
  { text: 'SEBI registered',         icon: 'mdi-shield-check-outline' },
  { text: 'Recordings for life',     icon: 'mdi-play-box-multiple-outline' },
  { text: 'Mynt + Zebu Algo access', icon: 'mdi-robot-outline' },
  { text: 'No tips, no hype',        icon: 'mdi-cancel' },
  { text: 'Hands-on drills',         icon: 'mdi-finance' },
]
const doubled = [...lines, ...lines]
</script>

<template>
  <section class="marquee-strip">
    <div class="marquee">
      <div class="marquee__track">
        <div v-for="(t, i) in doubled" :key="i" class="marquee-item">
          <v-icon size="18" class="marquee-icon">{{ t.icon }}</v-icon>
          <span>{{ t.text }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.marquee-strip {
  background: var(--zebu-cream);
  border-block: 1px solid var(--zebu-cream-strong);
  padding-block: 16px;
}
.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding-right: 28px;
  font-weight: 600;
  font-size: 0.98rem;
  letter-spacing: -0.01em;
  color: var(--zebu-text);
  white-space: nowrap;
}
.marquee-icon {
  color: var(--zebu-primary);
}
</style>
