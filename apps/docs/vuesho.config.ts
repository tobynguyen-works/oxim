import vitesseDark from '@pierre/highlights/themes/vitesse-dark'
import vitesseLight from '@pierre/highlights/themes/vitesse-light'
import { autoTypeTablePlugin } from '@vuesho/typescript'
import { googleFonts } from 'takumi-js/helpers'
import { createSite, recommendedPreset, vercelImage } from 'vuesho/config'
import { defineDocs } from 'vuesho/content'
import { stepsPlugin } from 'vuesho/markdown'
import { ogImagePlugin } from 'vuesho/og'

const docs = defineDocs()

export default createSite(docs.toSource())
  .plugins(
    recommendedPreset({ rss: false, image: false }),
    ogImagePlugin({
      options: () => ({ fonts: googleFonts(['Geist', 'Geist Mono']) }),
    }),
    stepsPlugin(),
    autoTypeTablePlugin(),
    vercelImage({ formats: ['image/avif', 'image/webp'], minimumCacheTTL: 3600 }),
  )
  .config({
    markdown: { highlight: { themes: { light: vitesseLight, dark: vitesseDark } } },

    site: {
      name: 'Oxim',
      baseUrl: 'https://oxim.tobyngn.me',
      git: {
        provider: 'github',
        user: 'phi-industries',
        repo: 'oxim',
        url: 'https://github.com',
        branch: 'main',
      },
      logo: '/logo.svg',
    },

    head: [{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.svg' } }],
  })
