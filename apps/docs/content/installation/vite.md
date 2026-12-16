---
title: Vite
description: Install Oxim, import it to your web bundlers
---

```package-install
@oxim/vite
```

Then, declare it in your `vite.config.ts`

```ts title="vite.config.ts"
import Oxim from '@oxim/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    Oxim({
      png: {
        method: 'lossy',
        maxQuality: 50,
        minQuality: 30,
      },
      jpeg: {
        quality: 50,
      },
    }),
  ],
})
```

That's it, now you can run `vite build` to see the magic. ✨
