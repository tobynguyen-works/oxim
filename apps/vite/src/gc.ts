import { ConfigService } from '@oxim/core'
import { Array, Effect, pipe } from 'effect'
import { KeyValueStore } from 'effect/persistence'

export const garbageCollector = (cacheKeys: readonly string[]) =>
  Effect.gen(function* () {
    const storage = yield* KeyValueStore.KeyValueStore
    const config = yield* ConfigService

    const availableCache = yield* storage.keys

    const activeKeysSet = new Set(cacheKeys)

    yield* pipe(
      availableCache,
      Array.filter((key) => !activeKeysSet.has(key)),
      Effect.forEach((key) => storage.remove(key), { concurrency: config.concurrency }),
    )
  })
