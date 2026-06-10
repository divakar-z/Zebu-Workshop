<script setup>
import { ref } from 'vue'
import { registrationsApi } from '@/services/registrations'

const emit = defineEmits(['submitted'])

const form = ref({ name: '', mobile: '', email: '' })
const formRef = ref(null)
const submitted = ref(false)

const required = (label) => (v) =>
  (v !== null && v !== undefined && String(v).trim().length > 0) || `${label} is required`

const rules = {
  name: [required('Name')],
  mobile: [
    required('Mobile'),
    (v) => /^[6-9]\d{9}$/.test(String(v || '').replace(/\s+/g, '')) || 'Enter a valid 10-digit mobile',
  ],
  email: [
    required('Email'),
    (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '') || 'Enter a valid email',
  ],
}

async function onSubmit() {
  const { valid } = await formRef.value.validate()
  if (!valid) return
  registrationsApi.add({
    name: form.value.name,
    email: form.value.email,
    mobile: form.value.mobile,
    source: 'join-now',
  })
  submitted.value = true
  emit('submitted')
}
</script>

<template>
  <div class="join-card">
    <div v-if="!submitted" class="join-card__inner">
      <span class="zebu-eyebrow">Join the next batch</span>
      <h2 class="join-card__title">Quick details — we'll reach out.</h2>
      <p class="join-card__subtitle">
        Drop your contact and we'll send workshop schedules and a seat link. No spam.
      </p>

      <v-form ref="formRef" class="join-form" validate-on="submit" @submit.prevent="onSubmit">
        <div class="form-field">
          <label class="form-label" for="join-name">Full name</label>
          <v-text-field
            id="join-name"
            v-model="form.name"
            :rules="rules.name"
            placeholder="Senthil Kumar"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            class="zebu-input"
          />
        </div>

        <div class="form-field">
          <label class="form-label" for="join-mobile">Mobile number</label>
          <v-text-field
            id="join-mobile"
            v-model="form.mobile"
            :rules="rules.mobile"
            placeholder="98765 43210"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            class="zebu-input"
          />
        </div>

        <div class="form-field">
          <label class="form-label" for="join-email">Email ID</label>
          <v-text-field
            id="join-email"
            v-model="form.email"
            :rules="rules.email"
            placeholder="senthil@example.com"
            type="email"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            class="zebu-input"
          />
        </div>

        <v-btn
          type="submit"
          class="submit-btn"
          color="btnclr"
          size="large"
          block
          variant="flat"
        >
          Join now
        </v-btn>

        <p class="form-disclaimer">
          By submitting, you agree to receive workshop-related updates from Zebu.
        </p>
      </v-form>
    </div>

    <div v-else class="success-state">
      <div class="success-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M5 12.5L10 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h3 class="success-title">You're on the list.</h3>
      <p class="success-body">We'll reach out shortly with the next workshop details.</p>
    </div>
  </div>
</template>

<style scoped>
.join-card {
  background: var(--zebu-surface);
  padding: clamp(20px, 2.4vw, 32px);
}
.join-card__title {
  font-family: var(--zebu-font-secondary, var(--zebu-font));
  font-size: clamp(1.2rem, 1.6vw, 1.5rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  margin-top: 8px;
  line-height: 1.2;
}
.join-card__subtitle {
  margin-top: 8px;
  margin-bottom: 18px;
  color: var(--zebu-text-muted);
  font-size: 0.88rem;
  line-height: 1.5;
}

.join-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.form-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.form-label {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--zebu-text);
}
.zebu-input :deep(.v-field) {
  border-radius: 999px;
  background: #FFFFFF;
  box-shadow: inset 0 0 0 1px var(--zebu-border);
  transition: box-shadow 0.18s ease;
}
.zebu-input :deep(.v-field__outline) { display: none; }
.zebu-input :deep(.v-field__input) {
  color: var(--zebu-text);
  font-size: 0.9rem;
  font-weight: 500;
  min-height: 42px;
  padding-top: 8px;
  padding-bottom: 8px;
  padding-inline-start: 18px;
}
.zebu-input :deep(.v-field:hover) {
  box-shadow: inset 0 0 0 1px var(--zebu-text-subtle);
}
.zebu-input :deep(.v-field--focused),
.zebu-input :deep(.v-field--focused:hover) {
  box-shadow: inset 0 0 0 1.5px var(--zebu-primary);
}

.submit-btn {
  margin-top: 6px;
  height: 46px;
  font-weight: 60 !important;
  font-size: 1rem;
  border-radius: 8px;
  text-transform: none;
  letter-spacing: 0;
}
.form-disclaimer {
  margin-top: 6px;
  font-size: 0.77rem;
  text-align: center;
  color: var(--zebu-text-muted);
  line-height: 1.45;
}

.success-state {
  text-align: center;
  padding: 40px 16px;
  max-width: 420px;
  margin-inline: auto;
}
.success-icon {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: rgba(67, 168, 51, 0.14);
  color: var(--zebu-success);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}
.success-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--zebu-text);
}
.success-body {
  margin-top: 8px;
  color: var(--zebu-text-muted);
  max-width: 32ch;
  margin-inline: auto;
}

@media (max-width: 960px) {
  .zebu-input :deep(.v-field),
  .zebu-input :deep(.v-field__input) { font-size: 16px; }
  .zebu-input :deep(.v-field__input) { min-height: 46px; }
  .form-label { font-size: 15px; }
  .submit-btn { font-size: 16px; }
  .join-card__title { font-size: 22px; }
  .join-card__subtitle { font-size: 16px; }
  .form-disclaimer { font-size: 13px; }
  .success-title { font-size: 20px; }
  .success-body { font-size: 16px; }
}
@media (max-width: 600px) {
  .join-card__title { font-size: 20px; }
  .join-card__subtitle { font-size: 15px; }
  .form-label { font-size: 14px; }
  .success-body { font-size: 15px; }
}
</style>
