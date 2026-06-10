<script setup>
import { computed, ref } from 'vue'
import { useContentStore } from '@/stores/content'
import { registrationsApi } from '@/services/registrations'

const content = useContentStore()
const reg = computed(() => content.site?.register)
const workshopOptions = computed(() =>
  (content.workshops || []).map(w => ({ title: w.title, value: w.id }))
)

const form = ref({
  firstName: '',
  email: '',
  mobile: '',
  workshop: null,
  experience: null,
})

const formRef = ref(null)
const submitted = ref(false)

const required = (label) => (v) =>
  (v !== null && v !== undefined && String(v).trim().length > 0) || `${label} is required`

const rules = {
  firstName: [required('Name')],
  email: [
    required('Email'),
    (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '') || 'Enter a valid email',
  ],
  mobile: [
    required('Mobile'),
    (v) => /^[6-9]\d{9}$/.test(String(v || '').replace(/\s+/g, '')) || 'Enter a valid 10-digit mobile',
  ],
  workshop: [required('Workshop')],
  experience: [required('Trading experience')],
}

async function onSubmit() {
  const { valid } = await formRef.value.validate()
  if (!valid) return
  const workshopTitle = workshopOptions.value.find(w => w.value === form.value.workshop)?.title || ''
  registrationsApi.add({
    name: form.value.firstName,
    email: form.value.email,
    mobile: form.value.mobile,
    workshopId: form.value.workshop,
    workshopTitle,
    experience: form.value.experience,
    source: 'landing',
  })
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
    form.value = { firstName: '', email: '', mobile: '', workshop: null, experience: null }
    formRef.value?.resetValidation()
  }, 4000)
}
</script>

<template>
  <section id="register" class="zebu-section register">
    <v-container>
      <div v-if="reg" class="register-shell">
        <!-- LEFT: brand / benefits -->
        <aside class="register-left">
          <span class="zebu-eyebrow">{{ reg.eyebrow }}</span>
          <h2 class="zebu-heading">{{ reg.title }}</h2>
          <p class="zebu-subheading mt-4">{{ reg.subtitle }}</p>

          <ul class="benefit-list">
            <li v-for="b in reg.benefits" :key="b">
              <span class="benefit-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span>{{ b }}</span>
            </li>
          </ul>

          <div class="social-proof" aria-label="4,200 plus traders have attended a Zebu workshop">
            <div class="sp-avatars" aria-hidden="true">
              <span class="sp-avatar" style="background:#01409F;">RM</span>
              <span class="sp-avatar" style="background:#6F4DFF;">PS</span>
              <span class="sp-avatar" style="background:#0B1F4D;">AK</span>
              <span class="sp-avatar sp-avatar--accent">DV</span>
            </div>
            <div class="sp-copy">
              <strong>4,200+ traders</strong>
              <span>have attended a Zebu workshop</span>
            </div>
          </div>

          <div class="register-assurance">
            <v-icon size="16">mdi-shield-check-outline</v-icon>
            <span>SEBI-registered. Your data stays with Zebu.</span>
          </div>
        </aside>

        <!-- RIGHT: form -->
        <div class="register-right">
          <v-form v-if="!submitted" ref="formRef" class="register-form" validate-on="submit" @submit.prevent="onSubmit">
            <div class="form-field">
              <label class="form-label" for="reg-first">Name</label>
              <v-text-field
                id="reg-first"
                v-model="form.firstName"
                :rules="rules.firstName"
                placeholder="Senthil Kumar"
                variant="outlined"
                density="comfortable"
                hide-details="auto"
                class="zebu-input"
              />
            </div>

            <div class="form-field">
              <label class="form-label" for="reg-email">Work email</label>
              <v-text-field
                id="reg-email"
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

            <div class="form-field">
              <label class="form-label" for="reg-mobile">Mobile</label>
              <v-text-field
                id="reg-mobile"
                v-model="form.mobile"
                :rules="rules.mobile"
                prefix="+91"
                placeholder="98765 43210"
                variant="outlined"
                density="comfortable"
                hide-details="auto"
                persistent-placeholder
                class="zebu-input zebu-input--with-prefix"
              />
            </div>

            <div class="form-field">
              <label class="form-label" for="reg-workshop">I'm interested in</label>
              <v-select
                id="reg-workshop"
                v-model="form.workshop"
                :rules="rules.workshop"
                :items="workshopOptions"
                item-title="title"
                item-value="value"
                placeholder="Pick a workshop"
                variant="outlined"
                density="comfortable"
                hide-details="auto"
                class="zebu-input"
                menu-icon="mdi-chevron-down"
              />
            </div>

            <div class="form-field">
              <label class="form-label" for="reg-exp">Trading experience</label>
              <v-select
                id="reg-exp"
                v-model="form.experience"
                :rules="rules.experience"
                :items="reg.experienceOptions"
                placeholder="Less than 1 year"
                variant="outlined"
                density="comfortable"
                hide-details="auto"
                class="zebu-input"
                menu-icon="mdi-chevron-down"
              />
            </div>

            <v-btn
              type="submit"
              class="zebu-pill submit-btn"
              color="primary"
              size="large"
              block
              append-icon="mdi-arrow-right"
            >
              {{ reg.submitLabel }}
            </v-btn>

            <p class="form-disclaimer">{{ reg.disclaimer }}</p>
          </v-form>

          <div v-else class="success-state mt-16">
            <div class="success-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M5 12.5L10 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3 class="success-title">You're on the list.</h3>
            <p class="success-body">
              We'll email you workshop details and reservation confirmation shortly.
            </p>
            <div class="reset-progress" aria-hidden="true"><span></span></div>
          </div>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.register {
  background: var(--zebu-surface);
}

.register-shell {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  border: 1px solid var(--zebu-border);
  border-radius: var(--zebu-radius-lg);
  overflow: hidden;
  background: var(--zebu-surface);
}

@media (max-width: 960px) {
  .register-shell { grid-template-columns: 1fr; }
}

.register-left {
  background: var(--zebu-cream);
  padding: clamp(28px, 3vw, 56px);
  border-right: 1px solid var(--zebu-cream-strong);
  display: flex;
  flex-direction: column;
}
@media (max-width: 960px) {
  .register-left { border-right: 0; border-bottom: 1px solid var(--zebu-cream-strong); }
}

.benefit-list {
  list-style: none;
  padding: 0;
  margin: 32px 0 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.benefit-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--zebu-text);
  line-height: 1.5;
}
.benefit-check {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: rgba(1, 64, 159, 0.10);
  color: var(--zebu-primary);
  margin-top: 1px;
}

.social-proof {
  margin-top: 32px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px 12px 12px;
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-cream-strong);
  border-radius: 999px;
  box-shadow: var(--zebu-shadow-sm);
  align-self: flex-start;
  max-width: 100%;
}
.sp-avatars {
  display: inline-flex;
  flex-shrink: 0;
}
.sp-avatar {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  border: 2px solid var(--zebu-surface);
  margin-left: -8px;
}
.sp-avatar:first-child { margin-left: 0; }
.sp-avatar--accent {
  background: var(--zebu-success, #19A05B);
}
.sp-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  min-width: 0;
}
.sp-copy strong {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--zebu-text);
  letter-spacing: -0.005em;
}
.sp-copy span {
  font-size: 0.78rem;
  color: var(--zebu-text-muted);
}

.register-assurance {
  margin-top: auto;
  padding-top: 28px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--zebu-text-muted);
}

.register-right {
  background: var(--zebu-surface);
  padding: clamp(28px, 3vw, 56px);
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-row--split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
@media (max-width: 600px) {
  .form-row--split { grid-template-columns: 1fr; }
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.form-label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--zebu-text-subtle);
}

/* Inputs — clean white surface, hairline border, crisp brand focus ring.
   We draw the border via inset box-shadow for pixel-perfect control and
   suppress Vuetify's default outline elements. */
.zebu-input :deep(.v-field) {
  border-radius: 999px;
  background: #FFFFFF;
  font-size: 0.96rem;
  box-shadow: inset 0 0 0 1px var(--zebu-border);
  transition: box-shadow 0.18s ease;
}
.zebu-input :deep(.v-field__outline) { display: none; }
.zebu-input :deep(.v-field__input) {
  color: var(--zebu-text);
  font-size: 0.96rem;
  font-weight: 500;
  min-height: 50px;
  padding-top: 12px;
  padding-bottom: 12px;
  padding-inline-start: 20px;
  letter-spacing: -0.005em;
}
.zebu-input :deep(.v-field__input::placeholder),
.zebu-input :deep(input::placeholder) {
  color: var(--zebu-text-disabled);
  opacity: 1;
  font-weight: 400;
}
.zebu-input :deep(.v-field:hover) {
  box-shadow: inset 0 0 0 1px var(--zebu-text-subtle);
}
.zebu-input :deep(.v-field--focused),
.zebu-input :deep(.v-field--focused:hover) {
  background: #FFFFFF;
  box-shadow: inset 0 0 0 1.5px var(--zebu-primary);
}

/* Mobile input — number starts right after the +91 prefix */
.zebu-input--with-prefix :deep(.v-field__input) {
  padding-inline-start: 10px;
}
.zebu-input--with-prefix :deep(input) { text-align: left; }
.zebu-input--with-prefix :deep(.v-field__prefix) {
  color: var(--zebu-primary);
  font-weight: 700;
  padding-inline: 20px 6px;
  border-right: 0;
  margin-right: 0;
}
.zebu-input :deep(.v-field__prefix) {
  color: var(--zebu-primary);
  font-weight: 700;
  padding-inline: 20px 6px;
  margin-right: 4px;
}
.zebu-input :deep(.v-field__append-inner) {
  padding-inline-end: 12px;
  align-self: center;
}
.zebu-input :deep(.v-field__append-inner .v-icon) {
  color: var(--zebu-primary);
  opacity: 0.7;
  transition: opacity 0.15s ease, transform 0.18s ease;
}
.zebu-input :deep(.v-field--focused .v-field__append-inner .v-icon) {
  opacity: 1;
  transform: rotate(180deg);
}

.submit-btn {
  margin-top: 18px;
  height: 54px;
  font-size: 1rem;
  letter-spacing: 0.005em;
  box-shadow: var(--zebu-shadow-btn);
}
.submit-btn:hover {
  box-shadow: 0 8px 20px rgba(1, 64, 159, 0.22), var(--zebu-shadow-btn);
}

.form-disclaimer {
  margin-top: 12px;
  font-size: 0.78rem;
  text-align: center;
  color: var(--zebu-text-muted);
  line-height: 1.55;
}

/* success state */
.success-state {
  text-align: center;
  padding: 48px 8px;
  animation: success-pop 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.success-state .success-icon {
  animation: success-check-pop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 0.05s both;
}
.success-state .success-icon svg path {
  stroke-dasharray: 28;
  stroke-dashoffset: 28;
  animation: success-check-draw 0.55s cubic-bezier(0.65, 0, 0.35, 1) 0.25s forwards;
}

.reset-progress {
  margin: 22px auto 0;
  width: 140px;
  height: 3px;
  border-radius: 999px;
  background: rgba(11, 31, 77, 0.10);
  overflow: hidden;
}
.reset-progress span {
  display: block;
  height: 100%;
  width: 100%;
  background: var(--zebu-primary);
  transform-origin: left center;
  animation: reset-shrink 4s linear forwards;
}

@keyframes success-pop {
  0%   { opacity: 0; transform: translateY(8px) scale(0.98); }
  100% { opacity: 1; transform: translateY(0)   scale(1); }
}
@keyframes success-check-pop {
  0%   { transform: scale(0.4); }
  60%  { transform: scale(1.15); }
  100% { transform: scale(1); }
}
@keyframes success-check-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes reset-shrink {
  from { transform: scaleX(1); }
  to   { transform: scaleX(0); }
}

@media (prefers-reduced-motion: reduce) {
  .success-state,
  .success-state .success-icon,
  .success-state .success-icon svg path,
  .reset-progress span {
    animation: none !important;
  }
  .success-state .success-icon svg path { stroke-dashoffset: 0; }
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
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
}
.success-body {
  margin-top: 8px;
  color: var(--zebu-text-muted);
  max-width: 32ch;
  margin-inline: auto;
}
</style>
