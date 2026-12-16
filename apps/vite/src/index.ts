import path from 'node:path'

import { NodeServices } from '@effect/platform-node'
import { ConfigService, defaultConfig, type Config } from '@oxim/core'
import { Duration, Effect, Layer, pipe } from 'effect'
import { Digest } from 'effect/crypto'
import { sync, tap, timed } from 'effect/Effect'
import { KeyValueStore } from 'effect/persistence'
import pc from 'picocolors'
import type { Plugin } from 'vite-plus'

import pkg from '../package.json'
import { program } from './program'
import { createLogger, Logger } from './services/logger'
import { convertMillisecondsToSeconds } from './utils'

export default function Oxim(opts: Partial<Config> = {}): Plugin {
  const options = { ...defaultConfig, ...opts } satisfies Config

  const ConfigLive = Layer.succeed(ConfigService, options)

  let cacheRoot: string

  return {
    name: pkg.name,
    apply: 'build',
    enforce: 'post',

    configResolved(config) {
      cacheRoot = path.join(config.cacheDir, 'oxim')
    },
    async generateBundle(_, bundles) {
      const LoggerLive = Layer.succeed(Logger, createLogger(this))
      const StorageLive = KeyValueStore.layerFileSystem(cacheRoot).pipe(
        Layer.provide(NodeServices.layer),
      )

      const appLayer = NodeServices.layer.pipe(
        Layer.provideMerge(ConfigLive),
        Layer.provideMerge(LoggerLive),
        Layer.provideMerge(StorageLive),
        Layer.provideMerge(Digest.layerWebCrypto),
      )

      const app = pipe(
        program(bundles),
        Effect.provide(appLayer),
        timed,
        tap(([duration]) =>
          sync(() => {
            pipe(
              `Completed in ${pipe(duration, Duration.toMillis, convertMillisecondsToSeconds)}s.`,
              pc.green,
              this.info,
            )
          }),
        ),
      )

      pipe(' generating optimized images ', pc.bgGreen, pc.black, this.info)

      await Effect.runPromise(app)
    },
  }
}
