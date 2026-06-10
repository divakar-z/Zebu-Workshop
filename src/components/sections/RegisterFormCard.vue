<script setup>
import { computed, ref, watch } from 'vue'
import { useContentStore } from '@/stores/content'
import { registrationsApi } from '@/services/registrations'
import { useRegisterDialog } from '@/composables/useRegisterDialog'

const content = useContentStore()
const { preselectedWorkshopId, isOpen } = useRegisterDialog()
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
// 'form' | 'payment' | 'confirmed-free' | 'confirmed-paid'
const step = ref('form')

const selectedWorkshop = computed(() =>
  (content.workshops || []).find(w => w.id === form.value.workshop) || null
)
const isPaid = computed(() => {
  const w = selectedWorkshop.value
  return !!(w && !w.isFree && Number(w.price) > 0)
})

watch(
  [isOpen, preselectedWorkshopId],
  ([open, id]) => {
    if (open && id) form.value.workshop = id
    if (!open) {
      step.value = 'form'
      form.value = { firstName: '', email: '', mobile: '', workshop: null, experience: null }
      formRef.value?.resetValidation()
    }
  },
  { immediate: true }
)

const required = (label) => (v) =>
  (v !== null && v !== undefined && String(v).trim().length > 0) || `${label} is required`

const rules = computed(() => ({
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
}))

function formatINR(n) {
  return Number(n || 0).toLocaleString('en-IN')
}

const submitLabel = computed(() => {
  if (!selectedWorkshop.value) return reg.value?.submitLabel || 'Continue'
  if (isPaid.value) return `Proceed to payment · ₹${formatINR(selectedWorkshop.value.price)}`
  return 'Confirm free registration'
})

async function onSubmit() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  const w = selectedWorkshop.value
  const payload = {
    name: form.value.firstName,
    email: form.value.email,
    mobile: form.value.mobile,
    workshopId: form.value.workshop,
    workshopTitle: w?.title || '',
    experience: form.value.experience,
    source: 'dialog',
  }

  if (isPaid.value) {
    step.value = 'payment'
    return
  }

  registrationsApi.add({ ...payload, paid: false })
  step.value = 'confirmed-free'
}

function onPay() {
  const w = selectedWorkshop.value
  registrationsApi.add({
    name: form.value.firstName,
    email: form.value.email,
    mobile: form.value.mobile,
    workshopId: form.value.workshop,
    workshopTitle: w?.title || '',
    experience: form.value.experience,
    source: 'dialog',
    paid: true,
    amount: w?.price || 0,
    gateway: 'CASHFREE',
  })
  step.value = 'confirmed-paid'
}

function backToForm() {
  step.value = 'form'
}
</script>

<template>
  <div v-if="reg" class="register-card" :class="{ 'register-card--success': step !== 'form' }">
    <!-- LEFT: brand / benefits (hidden once in payment / confirmation) -->
    <aside v-if="step === 'form'" class="register-card__left">
      <span class="zebu-eyebrow">{{ reg.eyebrow }}</span>
      <h2 class="register-card__title">{{ reg.title }}</h2>
      <p class="register-card__subtitle">{{ reg.subtitle }}</p>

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

    <!-- RIGHT: form / payment / confirmation -->
    <div class="register-card__right">
      <!-- STEP 1: FORM -->
      <v-form
        v-if="step === 'form'"
        ref="formRef"
        class="register-form"
        validate-on="submit"
        autocomplete="off"
        @submit.prevent="onSubmit"
      >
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
            autocomplete="off"
          />
        </div>

        <!-- Price chip (paid workshops only) -->
        <div v-if="selectedWorkshop" class="price-chip" :class="{ 'price-chip--free': !isPaid }">
          <div class="price-chip__label">
            <v-icon size="16">{{ isPaid ? 'mdi-tag-outline' : 'mdi-gift-outline' }}</v-icon>
            <span>{{ isPaid ? 'Workshop fee' : 'This session is free' }}</span>
          </div>
          <div v-if="isPaid" class="price-chip__amount">
            <span class="price-chip__price">₹{{ formatINR(selectedWorkshop.price) }}</span>
            <span
              v-if="selectedWorkshop.originalPrice && selectedWorkshop.originalPrice > selectedWorkshop.price"
              class="price-chip__strike"
            >₹{{ formatINR(selectedWorkshop.originalPrice) }}</span>
          </div>
          <div v-else class="price-chip__amount">
            <span class="price-chip__price">FREE</span>
          </div>
        </div>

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
            autocomplete="off"
          />
        </div>

        <div class="form-field">
          <label class="form-label" for="reg-mobile">Mobile</label>
          <v-text-field
            id="reg-mobile"
            v-model="form.mobile"
            :rules="rules.mobile"
            placeholder="98765 43210"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            class="zebu-input"
            autocomplete="off"
          />
        </div>

        <!-- Email + experience only for paid -->
        <template v-if="isPaid">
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
              autocomplete="off"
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
              autocomplete="off"
            />
          </div>
        </template>

        <v-btn
          type="submit"
          class="submit-btn"
          color="btnclr"
          size="large"
          block
          variant="flat"
          :append-icon="isPaid ? 'mdi-arrow-right' : undefined"
        >
          {{ submitLabel }}
        </v-btn>

        <p class="form-disclaimer">{{ reg.disclaimer }}</p>
      </v-form>

      <!-- STEP 2: PAYMENT SUMMARY (paid only) -->
      <div v-else-if="step === 'payment'" class="payment-state">
        <button type="button" class="payment-back" @click="backToForm">
          <v-icon size="16">mdi-arrow-left</v-icon>
          <span>Back to details</span>
        </button>

        <h3 class="payment-title">Review &amp; pay</h3>
        <p class="payment-subtitle">Secure checkout powered by Cashfree.</p>

        <div class="payment-summary">
          <div class="payment-row payment-row--workshop">
            <div class="payment-row__main">
              <span class="payment-row__label">Workshop</span>
              <strong class="payment-row__value">{{ selectedWorkshop?.title }}</strong>
              <span class="payment-row__meta">
                {{ selectedWorkshop?.dateLabel }} · {{ selectedWorkshop?.time }}
              </span>
            </div>
          </div>

          <hr class="payment-divider" />

          <div class="payment-row">
            <span class="payment-row__label">Registered to</span>
            <span class="payment-row__value">{{ form.firstName }}</span>
          </div>
          <div class="payment-row">
            <span class="payment-row__label">Mobile</span>
            <span class="payment-row__value">+91 {{ form.mobile }}</span>
          </div>
          <div class="payment-row">
            <span class="payment-row__label">Email</span>
            <span class="payment-row__value">{{ form.email }}</span>
          </div>

          <hr class="payment-divider" />

          <div class="payment-row">
            <span class="payment-row__label">Workshop fee</span>
            <span class="payment-row__value">₹{{ formatINR(selectedWorkshop?.price) }}</span>
          </div>
          <div
            v-if="selectedWorkshop?.originalPrice && selectedWorkshop.originalPrice > selectedWorkshop.price"
            class="payment-row payment-row--discount"
          >
            <span class="payment-row__label">You save</span>
            <span class="payment-row__value">
              − ₹{{ formatINR(selectedWorkshop.originalPrice - selectedWorkshop.price) }}
            </span>
          </div>

          <hr class="payment-divider" />

          <div class="payment-row payment-row--total">
            <span class="payment-row__label">Total payable</span>
            <span class="payment-row__value">₹{{ formatINR(selectedWorkshop?.price) }}</span>
          </div>
        </div>

        <v-btn
          class="submit-btn"
          color="btnclr"
          size="large"
          block
          variant="flat"
          append-icon="mdi-lock-outline"
          @click="onPay"
        >
          Pay ₹{{ formatINR(selectedWorkshop?.price) }} securely
        </v-btn>

        <div class="payment-trust">
          <v-icon size="14">mdi-shield-check-outline</v-icon>
          <span>256-bit encrypted · UPI, cards, netbanking</span>
        </div>
      </div>

      <!-- STEP 3a: FREE CONFIRMATION -->
      <div v-else-if="step === 'confirmed-free'" class="success-state">
        <div class="success-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5L10 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3 class="success-title">You're registered.</h3>
        <p class="success-body">
          We'll send the join link for <strong>{{ selectedWorkshop?.title }}</strong>
          to +91 {{ form.mobile }} shortly.
        </p>
      </div>

      <!-- STEP 3b: PAID CONFIRMATION -->
      <div v-else-if="step === 'confirmed-paid'" class="success-state">
        <div class="success-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5L10 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3 class="success-title">Payment successful</h3>
        <p class="success-body">
          ₹{{ formatINR(selectedWorkshop?.price) }} received for
          <strong>{{ selectedWorkshop?.title }}</strong>.
        </p>
        <p class="success-body success-body--muted">
          A confirmation has been sent to {{ form.email }} and +91 {{ form.mobile }}.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-card {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  background: var(--zebu-surface);
}
.register-card--success { grid-template-columns: 1fr; }

@media (max-width: 860px) {
  .register-card { grid-template-columns: 1fr; }
}

/* LEFT panel */
.register-card__left {
  background: var(--zebu-cream);
  padding: clamp(20px, 2.4vw, 32px);
  border-right: 1px solid var(--zebu-cream-strong);
  display: flex;
  flex-direction: column;
}
@media (max-width: 860px) {
  .register-card__left {
    border-right: 0;
    border-bottom: 1px solid var(--zebu-cream-strong);
  }
}
.register-card__title {
  font-family: var(--zebu-font-secondary, var(--zebu-font));
  font-size: clamp(1.2rem, 1.6vw, 1.5rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  margin-top: 8px;
  line-height: 1.2;
}
.register-card__subtitle {
  margin-top: 8px;
  color: var(--zebu-text-muted);
  font-size: 0.84rem;
  line-height: 1.5;
}

.benefit-list {
  list-style: none;
  padding: 0;
  margin: 18px 0 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.benefit-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--zebu-text);
  line-height: 1.45;
}
.benefit-check {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: rgba(1, 64, 159, 0.10);
  color: var(--zebu-primary);
  margin-top: 1px;
}

.social-proof {
  margin-top: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px 10px 10px;
  background: var(--zebu-surface);
  border: 1px solid var(--zebu-cream-strong);
  border-radius: 999px;
  box-shadow: var(--zebu-shadow-sm);
  align-self: flex-start;
  max-width: 100%;
}
.sp-avatars { display: inline-flex; flex-shrink: 0; }
.sp-avatar {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 0.6rem;
  font-weight: 700;
  border: 2px solid var(--zebu-surface);
  margin-left: -8px;
}
.sp-avatar:first-child { margin-left: 0; }
.sp-avatar--accent { background: var(--zebu-success, #19A05B); }
.sp-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  min-width: 0;
}
.sp-copy strong {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--zebu-text);
}
.sp-copy span {
  font-size: 0.7rem;
  color: var(--zebu-text-muted);
}

.register-assurance {
  margin-top: auto;
  padding-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.76rem;
  color: var(--zebu-text-muted);
}

/* RIGHT panel */
.register-card__right {
  background: var(--zebu-surface);
  padding: clamp(20px, 2.4vw, 32px);
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.form-label {
  font-size: 1rem;
  font-weight: 70;
  letter-spacing: 0.01em;
  color: var(--zebu-text);
}

.zebu-input :deep(.v-field) {
  border-radius: 999px;
  background: #FFFFFF;
  font-size: 1rem;
  box-shadow: inset 0 0 0 1px var(--zebu-border);
  transition: box-shadow 0.18s ease;
}
.zebu-input :deep(.v-field__outline) { display: none; }
.zebu-input :deep(.v-field__input) {
  color: var(--zebu-text);
  font-size: .9rem;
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
.zebu-input--with-prefix :deep(.v-field__input) { padding-inline-start: 10px; }
.zebu-input :deep(.v-field__prefix) {
  color: var(--zebu-primary);
  font-weight: 700;
  font-size: 0.9rem;
  padding-inline: 18px 6px;
  display: inline-flex;
  align-items: center;
  line-height: 1;
}

/* Price chip shown once a workshop is picked */
.price-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: rgba(1, 64, 159, 0.06);
  border: 1px solid rgba(1, 64, 159, 0.18);
  border-radius: 12px;
  margin: 4px 0 2px;
}
.price-chip--free {
  background: rgba(25, 160, 91, 0.08);
  border-color: rgba(25, 160, 91, 0.28);
}
.price-chip__label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1rem;
  font-weight: 60;
  color: var(--zebu-text-muted);
}
.price-chip--free .price-chip__label { color: var(--zebu-success, #19A05B); }
.price-chip__amount {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}
.price-chip__price {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--zebu-text);
  letter-spacing: -0.01em;
}
.price-chip--free .price-chip__price { color: var(--zebu-success, #19A05B); }
.price-chip__strike {
  font-size: 0.8rem;
  color: var(--zebu-text-muted);
  text-decoration: line-through;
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

/* Payment state */
.payment-state {
  max-width: 440px;
  margin-inline: auto;
  padding: 8px 4px 12px;
}
.payment-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: 0;
  padding: 4px 0;
  color: var(--zebu-primary, #0037B7);
  font-family: var(--zebu-font);
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  cursor: pointer;
}
.payment-back:hover { color: var(--zebu-primary-dark, #003F9E); }
.payment-title {
  font-family: var(--zebu-font);
  font-size: clamp(1.2rem, 1.6vw, 1.5rem);
  font-weight: 700;
  color: var(--zebu-text);
  margin-top: 10px;
  letter-spacing: -0.015em;
  line-height: 1.2;
}
.payment-subtitle {
  font-family: var(--zebu-font);
  font-size: 0.95rem;
  color: var(--zebu-text-muted);
  margin-top: 6px;
  line-height: 1.5;
}
.payment-summary {
  margin-top: 16px;
  padding: 14px 16px;
  border: 1px solid var(--zebu-border);
  border-radius: 12px;
  background: var(--zebu-surface);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.payment-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  font-family: var(--zebu-font);
  font-size: 0.92rem;
}
.payment-row__label {
  color: var(--zebu-text-muted);
  font-weight: 500;
  letter-spacing: 0.01em;
}
.payment-row__value {
  color: var(--zebu-text);
  font-weight: 600;
  text-align: right;
  word-break: break-word;
}
.payment-row--workshop {
  display: block;
}
.payment-row--workshop .payment-row__main {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.payment-row--workshop .payment-row__value {
  text-align: left;
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.payment-row--workshop .payment-row__meta {
  font-size: 0.82rem;
  color: var(--zebu-text-muted);
}
.payment-row--discount .payment-row__value { color: var(--zebu-success, #43A833); }
.payment-row--total .payment-row__label,
.payment-row--total .payment-row__value {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--zebu-text);
  letter-spacing: -0.01em;
}
.payment-divider {
  border: 0;
  border-top: 1px dashed var(--zebu-border);
  margin: 4px 0;
}
.payment-state .submit-btn { margin-top: 16px; }
.payment-trust {
  margin-top: 12px;
  display: inline-flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  gap: 6px;
  font-family: var(--zebu-font);
  font-size: 0.82rem;
  color: var(--zebu-text-muted);
  letter-spacing: 0.01em;
}

.success-state {
  text-align: center;
  padding: 40px 16px;
  max-width: 460px;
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
  font-family: var(--zebu-font);
  font-size: clamp(1.3rem, 1.8vw, 1.6rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
  line-height: 1.2;
}
.success-body {
  margin-top: 10px;
  font-family: var(--zebu-font);
  font-size: 0.98rem;
  color: var(--zebu-text-muted);
  max-width: 42ch;
  margin-inline: auto;
  line-height: 1.55;
}
.success-body strong {
  color: var(--zebu-text);
  font-weight: 700;
}
.success-body--muted {
  margin-top: 8px;
  font-size: 0.88rem;
}

@media (max-width: 960px) {
  .zebu-input :deep(.v-field),
  .zebu-input :deep(.v-field__input),
  .zebu-input :deep(.v-field__prefix) { font-size: 16px; }
  .zebu-input :deep(.v-field__input) { min-height: 46px; }
  .form-label { font-size: 15px; }
  .submit-btn { font-size: 16px; }
  .price-chip__label { font-size: 15px; }
  .price-chip__price { font-size: 17px; }
  .form-disclaimer { font-size: 13px; }
}
@media (max-width: 600px) {
  .register-card__left {
    padding: 16px 18px;
  }
  .register-card__left .zebu-eyebrow { font-size: 13px; }
  .register-card__title { font-size: 20px; margin-top: 4px; }
  .register-card__subtitle,
  .benefit-list,
  .social-proof,
  .register-assurance { display: none; }
  .form-label { font-size: 14px; }
  .price-chip__label { font-size: 14px; }
  .price-chip__price { font-size: 16px; }
  .success-title { font-size: 20px; }
  .success-body { font-size: 16px; }
  .success-body--muted { font-size: 14px; }
  .payment-title { font-size: 19px; }
  .payment-subtitle { font-size: 15px; }
  .payment-row { font-size: 15px; }
  .payment-row--total .payment-row__label,
  .payment-row--total .payment-row__value { font-size: 16px; }
  .payment-trust { font-size: 13px; }
}
</style>
