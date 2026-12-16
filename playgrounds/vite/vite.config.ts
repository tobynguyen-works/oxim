import Oxim from '@oxim/vite'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  plugins: [Oxim()],
  run: {
    tasks: {
      build: {
        command: 'vp build',
        dependsOn: [{ task: 'build', from: 'dependencies' }],
      },
    },
  },
})
