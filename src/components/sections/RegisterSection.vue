<script setup>
import { computed, ref } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const reg = computed(() => content.site?.register)
const workshopOptions = computed(() =>
  (content.workshops || []).map(w => ({ title: w.title, value: w.id }))
)

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  city: '',
  workshop: null,
  experience: null,
})

const submitted = ref(false)

function onSubmit() {
  console.log('register submit', form.value)
  submitted.value = true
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

          <div class="register-assurance">
            <v-icon size="16">mdi-shield-check-outline</v-icon>
            <span>SEBI-registered. Your data stays with Zebu.</span>
          </div>
        </aside>

        <!-- RIGHT: form -->
        <div class="register-right">
          <v-form v-if="!submitted" class="register-form" @submit.prevent="onSubmit">
            <div class="form-row form-row--split">
              <div class="form-field">
                <label class="form-label" for="reg-first">First name</label>
                <v-text-field
                  id="reg-first"
                  v-model="form.firstName"
                  placeholder="Senthil"
                  variant="outlined"
                  density="comfortable"
                  hide-details
                  class="zebu-input"
                />
              </div>
              <div class="form-field">
                <label class="form-label" for="reg-last">Last name</label>
                <v-text-field
                  id="reg-last"
                  v-model="form.lastName"
                  placeholder="Kumar"
                  variant="outlined"
                  density="comfortable"
                  hide-details
                  class="zebu-input"
                />
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="reg-email">Work email</label>
              <v-text-field
                id="reg-email"
                v-model="form.email"
                placeholder="senthil@example.com"
                type="email"
                variant="outlined"
                density="comfortable"
                hide-details
                class="zebu-input"
              />
            </div>

            <div class="form-row form-row--split">
              <div class="form-field">
                <label class="form-label" for="reg-mobile">Mobile</label>
                <v-text-field
                  id="reg-mobile"
                  v-model="form.mobile"
                  prefix="+91"
                  placeholder="98765 43210"
                  variant="outlined"
                  density="comfortable"
                  hide-details
                  class="zebu-input"
                />
              </div>
              <div class="form-field">
                <label class="form-label" for="reg-city">City</label>
                <v-text-field
                  id="reg-city"
                  v-model="form.city"
                  placeholder="Chennai"
                  variant="outlined"
                  density="comfortable"
                  hide-details
                  class="zebu-input"
                />
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="reg-workshop">I'm interested in</label>
              <v-select
                id="reg-workshop"
                v-model="form.workshop"
                :items="workshopOptions"
                item-title="title"
                item-value="value"
                placeholder="Pick a workshop"
                variant="outlined"
                density="comfortable"
                hide-details
                class="zebu-input"
                menu-icon="mdi-chevron-down"
              />
            </div>

            <div class="form-field">
              <label class="form-label" for="reg-exp">Trading experience</label>
              <v-select
                id="reg-exp"
                v-model="form.experience"
                :items="reg.experienceOptions"
                placeholder="Less than 1 year"
                variant="outlined"
                density="comfortable"
                hide-details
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
  background: rgba(11, 95, 255, 0.10);
  color: var(--zebu-primary);
  margin-top: 1px;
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
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--zebu-text);
}

/* Input polish — soft tinted fill, hairline border, matches the cream pane.
   Vuetify's outlined-variant outline elements are hidden; we draw a clean
   border via inset box-shadow for predictable rendering. */
.zebu-input :deep(.v-field) {
  border-radius: 8px;
  background: #F2F6FF;
  font-size: 0.95rem;
  box-shadow: inset 0 0 0 1px #DCE6FF;
  transition: background 0.15s ease, box-shadow 0.15s ease;
}
.zebu-input :deep(.v-field__outline) { display: none; }
.zebu-input :deep(.v-field__input) {
  color: var(--zebu-text);
  font-size: 0.95rem;
  min-height: 46px;
  padding-top: 10px;
  padding-bottom: 10px;
  padding-inline-start: 14px;
}
.zebu-input :deep(.v-field__input::placeholder),
.zebu-input :deep(input::placeholder) {
  color: rgba(14, 27, 51, 0.40);
  opacity: 1;
  font-weight: 400;
}
.zebu-input :deep(.v-field:hover) {
  background: #E8EFFF;
  box-shadow: inset 0 0 0 1px #C5D4FF;
}
.zebu-input :deep(.v-field--focused),
.zebu-input :deep(.v-field--focused:hover) {
  background: #FFFFFF;
  box-shadow:
    inset 0 0 0 1.5px var(--zebu-primary),
    0 0 0 4px rgba(11, 95, 255, 0.12);
}
.zebu-input :deep(.v-field__prefix) {
  color: var(--zebu-text-muted);
  font-weight: 500;
  padding-inline: 14px 6px;
}
.zebu-input :deep(.v-field__append-inner) {
  padding-inline-end: 10px;
}
.zebu-input :deep(.v-field__append-inner .v-icon) {
  color: var(--zebu-text-muted);
}

.submit-btn {
  margin-top: 14px;
  height: 52px;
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
}
.success-icon {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: rgba(22, 163, 74, 0.12);
  color: #16A34A;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}
.success-title {
  font-size: 1.4rem;
  font-weight: 600;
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
