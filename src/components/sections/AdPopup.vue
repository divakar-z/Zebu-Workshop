<script setup>
import { onMounted, ref } from 'vue'
import adImage from '@/assets/1.png'

const dialogOpen = ref(false)
const floatVisible = ref(false)
const minimized = ref(false)

onMounted(() => {
  setTimeout(() => {
    dialogOpen.value = true
  }, 900)
})

function handleClose() {
  dialogOpen.value = false
  minimized.value = true
  setTimeout(() => {
    floatVisible.value = true
  }, 250)
}

function reopen() {
  dialogOpen.value = true
}
</script>

<template>
  <div>
    <v-dialog
      v-model="dialogOpen"
      max-width="360"
      width="86vw"
      scrim="#0B1F4D"
      class="ad-dialog"
    >
      <div class="ad-dialog__shell">
        <button
          type="button"
          class="ad-dialog__close"
          aria-label="Close advertisement"
          @click="handleClose"
        >
          <v-icon size="16">mdi-close</v-icon>
        </button>
        <a href="#upcoming" class="ad-dialog__media" @click="dialogOpen = false">
          <img :src="adImage" alt="Zebu workshop announcement" />
        </a>
      </div>
    </v-dialog>

    <Transition name="ad-float">
      <button
        v-if="floatVisible && !dialogOpen && minimized"
        type="button"
        class="ad-float"
        aria-label="Open announcement"
        @click="reopen"
      >
        <img :src="adImage" alt="Zebu announcement" class="ad-float__img" />
        <span class="ad-float__pulse" aria-hidden="true"></span>
      </button>
    </Transition>
  </div>
</template>

<style scoped>
/* ---- Dialog ---- */
.ad-dialog :deep(.v-overlay__scrim) {
  opacity: 0.45 !important;
  backdrop-filter: blur(6px) saturate(120%);
  -webkit-backdrop-filter: blur(6px) saturate(120%);
}
.ad-dialog__shell {
  position: relative;
  background: #fff;
  border-radius: 20px;
  padding: 8px;
  box-shadow: 0 30px 80px rgba(11, 31, 77, 0.4), 0 8px 24px rgba(11, 31, 77, 0.22);
  animation: ad-pop 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes ad-pop {
  from { opacity: 0; transform: scale(0.92) translateY(12px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
.ad-dialog__media {
  display: block;
  line-height: 0;
  border-radius: 14px;
  overflow: hidden;
  background: #0B1F4D;
}
.ad-dialog__media img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 72vh;
  object-fit: contain;
}

.ad-dialog__close {
  position: absolute;
  top: -12px;
  right: -12px;
  z-index: 20;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: #fff;
  color: #0B1F4D;
  border: 1px solid rgba(0,0,0,0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(11, 31, 77, 0.18);
  transition: background 160ms ease, transform 160ms ease;
}
.ad-dialog__close:hover {
  background: #0B1F4D;
  color: #fff;
  transform: scale(1.08);
}
.ad-dialog__close :deep(.v-icon) { color: inherit; }

/* ---- Floating thumb ---- */
.ad-float {
  position: fixed;
  right: 22px;
  bottom: 84px;
  z-index: 999;
  width: 96px;
  height: 96px;
  border-radius: 16px;
  border: 2px solid #fff;
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  background: #0B1F4D;
  box-shadow: 0 14px 32px -10px rgba(11, 31, 77, 0.45),
              0 4px 10px rgba(0, 0, 0, 0.12);
  animation: ad-float-bob 3.6s ease-in-out infinite;
  transition: transform 220ms ease, box-shadow 220ms ease;
}
.ad-float:hover {
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 18px 38px -10px rgba(11, 31, 77, 0.55),
              0 6px 14px rgba(0, 0, 0, 0.16);
}
.ad-float:focus-visible {
  outline: 2px solid var(--zebu-primary, #0b5fff);
  outline-offset: 3px;
}
.ad-float__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.ad-float__pulse {
  position: absolute;
  inset: -2px;
  border-radius: 16px;
  pointer-events: none;
  box-shadow: 0 0 0 0 rgba(11, 95, 255, 0.6);
  animation: ad-float-pulse 2.4s ease-out infinite;
}

@keyframes ad-float-bob {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-6px); }
}
@keyframes ad-float-pulse {
  0%   { box-shadow: 0 0 0 0 rgba(11, 95, 255, 0.55); }
  70%  { box-shadow: 0 0 0 16px rgba(11, 95, 255, 0); }
  100% { box-shadow: 0 0 0 0 rgba(11, 95, 255, 0); }
}

/* Entrance/exit for the floating thumb */
.ad-float-enter-active,
.ad-float-leave-active {
  transition: opacity 260ms ease, transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.ad-float-enter-from {
  opacity: 0;
  transform: translateY(40px) scale(0.6);
}
.ad-float-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.8);
}

@media (max-width: 600px) {
  .ad-float {
    right: 14px;
    bottom: 72px;
    width: 78px;
    height: 78px;
    border-radius: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ad-float,
  .ad-float__pulse,
  .ad-dialog__shell { animation: none !important; }
}
</style>
