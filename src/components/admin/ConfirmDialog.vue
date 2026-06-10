<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: 'Delete item?' },
  message: { type: String, default: 'This action cannot be undone.' },
  itemLabel: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Delete' },
  cancelLabel: { type: String, default: 'Cancel' },
  tone: { type: String, default: 'danger' }, // 'danger' | 'primary'
})
const emit = defineEmits(['update:modelValue', 'confirm'])

function close() { emit('update:modelValue', false) }
function ok() { emit('confirm'); emit('update:modelValue', false) }
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="(v) => emit('update:modelValue', v)"
    max-width="460"
    class="adm-dialog adm-confirm"
  >
    <v-card>
      <div class="adm-confirm__body">
        <div class="adm-confirm__icon" :class="`is-${tone}`">
          <v-icon size="22" color="white">
            {{ tone === 'danger' ? 'mdi-trash-can-outline' : 'mdi-alert-circle-outline' }}
          </v-icon>
        </div>
        <h3 class="adm-confirm__title">{{ title }}</h3>
        <p class="adm-confirm__msg">
          {{ message }}
          <strong v-if="itemLabel" class="adm-confirm__item">“{{ itemLabel }}”</strong>
        </p>
      </div>
      <div class="adm-dialog__foot">
        <v-btn class="adm-btn-discard" variant="outlined" @click="close">{{ cancelLabel }}</v-btn>
        <v-btn
          :class="tone === 'danger' ? 'adm-btn-danger' : 'adm-btn-save'"
          @click="ok"
        >
          {{ confirmLabel }}
        </v-btn>
      </div>
    </v-card>
  </v-dialog>
</template>
