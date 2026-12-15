import { createSite, recommendedPreset } from 'vuesho/config'
import { defineDocs } from 'vuesho/content'
import { ogImagePlugin } from 'vuesho/og'
import { stepsPlugin } from 'vuesho/markdown'
import { autoTypeTablePlugin } from '@vuesho/typescript'

import vitesseLight from '@pierre/highlights/themes/vitesse-light'
import vitesseDark from '@pierre/highlights/themes/vitesse-dark'

const docs = defineDocs()

export default createSite(docs.toSource())
  .plugins(
    recommendedPreset({ rss: false, image: false }),
    ogImagePlugin(),
    stepsPlugin(),
    autoTypeTablePlugin(),
  )
  .config({
    markdown: { highlight: { themes: { light: vitesseLight, dark: vitesseDark } } },

    site: {
      name: 'Oxim',
      baseUrl: 'https://oxim.tobyngn.me',
      git: {
        provider: 'github',
        user: 'tobynguyen27',
        repo: 'oxim',
        url: 'https://github.com',
        branch: 'main',
      },
      logo: '/logo.svg',
    },
  })
