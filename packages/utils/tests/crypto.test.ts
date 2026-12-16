import { describe, it, expect } from '@effect/vitest'
import { Effect } from 'effect'
import { Digest } from 'effect/crypto'

import { hash } from '../src'

describe('hash', () => {
  it.effect('should produce the SHA-256 hex digest of a string', () =>
    Effect.gen(function* () {
      const result = yield* hash('hello world')

      expect(result).toBe('b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9')
    }).pipe(Effect.provide(Digest.layerWebCrypto)),
  )

  it.effect('should hash bytes the same as the equivalent string', () =>
    Effect.gen(function* () {
      const result = yield* hash(new TextEncoder().encode('hello world'))

      expect(result).toBe('b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9')
    }).pipe(Effect.provide(Digest.layerWebCrypto)),
  )
})
