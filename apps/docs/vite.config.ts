import { defineConfig } from 'vite'
import vuesho from 'vuesho/vite'
import { FontaineTransform } from 'fontaine'

export default defineConfig({
  plugins: [vuesho(), FontaineTransform.vite({ fallbacks: ['Arial'] })],
  nitro: { preset: 'vercel' },
})
