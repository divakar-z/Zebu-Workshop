<script setup>
</script>

<template>
  <section class="tagline">
    <v-container>
      <div class="tagline-wrap reveal">
        <span class="tagline-mark" aria-hidden="true">“</span>
        <p class="tagline-text">
          Learn it on <span class="tagline-accent">Saturday</span>. Use it on <span class="tagline-accent">Monday</span>.
        </p>
        <p class="tagline-sub">
          Built for people who want to understand the market, not just watch reels about it.
        </p>
        <div class="tagline-attribution">
          <span class="tagline-line" aria-hidden="true"></span>
          <span>Zebu Workshops · Since 2013</span>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.tagline {
  background: var(--zebu-cream);
  border-block: 1px solid var(--zebu-cream-strong);
  padding-block: clamp(40px, 4.8vw, 88px);
}

.tagline-wrap {
  max-width: 760px;
  margin: 0 auto;
  text-align: center;
  position: relative;
}

.tagline-mark {
  display: block;
  font-family: 'Inter', serif;
  font-size: 2.2rem;
  line-height: 0.6;
  color: var(--zebu-primary);
  font-weight: 700;
  margin-bottom: 12px;
}

.tagline-text {
  font-size: clamp(1.1rem, 1.5vw, 1.7rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.32;
  color: var(--zebu-text);
}

.tagline-accent {
  color: var(--zebu-primary);
  font-style: italic;
  font-weight: 700;
}

.tagline-sub {
  margin-top: 14px;
  font-size: 0.95rem;
  color: var(--zebu-text-muted);
  line-height: 1.55;
  max-width: 52ch;
  margin-inline: auto;
}

.tagline-attribution {
  margin-top: 28px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}
.tagline-line {
  display: inline-block;
  width: 40px;
  height: 1px;
  background: var(--zebu-text-muted);
}
</style>
