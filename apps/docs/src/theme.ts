import { defineTheme } from 'vuesho/theme'
import defaultTheme from 'vuesho/theme/default'
import SpaciousLayout from 'vuesho/layouts/spacious'

export default defineTheme({
  extends: defaultTheme,
  layouts: { default: SpaciousLayout },
})
