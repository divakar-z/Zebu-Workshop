import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

const zebuLight = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    'surface-variant': '#F2F6FF',
    primary: '#0B5FFF',
    'primary-darken-1': '#0846C2',
    secondary: '#0B1F4D',
    accent: '#0B5FFF',
    success: '#16A34A',
    warning: '#F59E0B',
    error: '#DC2626',
    info: '#0EA5E9',
  },
}

const zebuDark = {
  dark: true,
  colors: {
    background: '#0B1020',
    surface: '#131A33',
    'surface-variant': '#1F2747',
    primary: '#6EA0FF',
    secondary: '#FFFFFF',
    accent: '#6EA0FF',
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
      rounded: 'lg',
      flat: true,
      style: 'text-transform: none; letter-spacing: 0; font-weight: 600;',
    },
    VCard: { rounded: 'lg', flat: true },
    VTextField: { variant: 'outlined', density: 'comfortable', rounded: 'md' },
    VSelect: { variant: 'outlined', density: 'comfortable', rounded: 'md' },
    VExpansionPanel: { rounded: 'md' },
    VChip: { rounded: 'sm' },
  },
})
