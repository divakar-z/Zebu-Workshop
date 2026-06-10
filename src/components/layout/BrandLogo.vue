<script setup>
defineProps({
  width: { type: [Number, String], default: null },
  height: { type: [Number, String], default: null },
})
</script>

<template>
  <span class="brand-logo" role="img" aria-label="Zebu Workshops">
    <span class="brand-logo__mark">Z</span>
    <span class="brand-logo__name">
      Zebu <span class="brand-logo__sub">Workshops</span>
    </span>
  </span>
</template>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: inherit;
  line-height: 1;
}
.brand-logo__mark {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: var(--zebu-primary, #0b5fff);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0;
}
.brand-logo__name {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--zebu-text, #0b1020);
}
.brand-logo__sub {
  font-weight: 400;
  color: var(--zebu-text-muted, #5b6478);
}

@media (max-width: 960px) {
  .brand-logo { gap: 10px; }
  .brand-logo__mark { width: 34px; height: 34px; font-size: 16px; }
  .brand-logo__name { font-size: 17px; }
}
@media (max-width: 600px) {
  .brand-logo__mark { width: 32px; height: 32px; font-size: 15px; }
  .brand-logo__name { font-size: 16px; }
}
</style>
