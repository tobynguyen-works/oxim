import { FontaineTransform } from 'fontaine'
import { defineConfig } from 'vite'
import vuesho from 'vuesho/vite'

export default defineConfig({
  plugins: [vuesho(), FontaineTransform.vite({ fallbacks: ['Arial'] })],
  nitro: { preset: 'vercel' },
})
