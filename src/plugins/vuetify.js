import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

const zebuLight = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    'surface-variant': '#F1F3F8',
    primary: '#0037B7',
    'primary-darken-1': '#003F9E',
    secondary: '#0037B7',
    accent: '#0037B7',
    success: '#43A833',
    warning: '#F57600',
    error: '#F23645',
    info: '#0037B7',
    mainbg: '#FFFFFF',
    maintext: '#000000DE',
    secbg: '#F1F3F8',
    subtext: '#666666',
    outline: '#EBEEF0',
    subline: '#454344',
    mainred: '#F23645',
    maingreen: '#43A833',
    secred: '#FFCDCD',
    secgreen: '#ECF8F1',
    btnclr: '#2A2A2A',
    btntext: '#FFFFFF',
    cardbg: '#FFFFFF',
    primhover: '#CFD9F2',
  },
}

const zebuDark = {
  dark: true,
  colors: {
    background: '#000000',
    surface: '#121212',
    'surface-variant': '#2A2A2A',
    primary: '#2E65F6',
    secondary: '#2E65F6',
    accent: '#2E65F6',
    success: '#1BBC00',
    warning: '#F57600',
    error: '#FF1717',
    info: '#2E65F6',
    mainbg: '#000000',
    maintext: '#FFFFFF',
    secbg: '#2A2A2A',
    subtext: '#999999',
    outline: '#454344',
    subline: '#EBEEF0',
    mainred: '#FF1717',
    maingreen: '#1BBC00',
    secred: '#4D0000',
    secgreen: '#163D10',
    btnclr: '#B0BEC5',
    btntext: '#000000',
    cardbg: '#121212',
    primhover: '#2E65F61A',
  },
}

export default createVuetify({
  theme: {
    defaultTheme: 'zebuLight',
    themes: { zebuLight, zebuDark },
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  defaults: {
    VBtn: {
      rounded: 'pill',
      flat: true,
      style: "text-transform: none; letter-spacing: 0; font-weight: 600; font-family: 'tenon'; border-radius: 9999px;",
    },
    VCard: {
      flat: true,
      style: 'border-radius: 16px;',
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
      style: 'border-radius: 12px;',
      autocomplete: 'off',
    },
    VTextarea: {
      autocomplete: 'off',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
      style: 'border-radius: 12px;',
      autocomplete: 'off',
    },
    VCombobox: {
      autocomplete: 'off',
    },
    VAutocomplete: {
      autocomplete: 'off',
    },
    VForm: {
      autocomplete: 'off',
    },
    VExpansionPanel: { style: 'border-radius: 12px;' },
    VChip: { rounded: 'pill' },
  },
})
