import SpaciousLayout from 'vuesho/layouts/spacious'
import { defineTheme } from 'vuesho/theme'
import defaultTheme from 'vuesho/theme/default'

export default defineTheme({
  extends: defaultTheme,
  layouts: { default: SpaciousLayout },
  // @ts-ignore
  bodies: { 'og-image': () => import('./OgImage.vue') },
})
