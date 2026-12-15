import { defineConfig } from 'vite'
import vuesho from 'vuesho/vite'

export default defineConfig({
  plugins: [vuesho()],
  nitro: { preset: 'vercel' },
})
