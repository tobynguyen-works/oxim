import { Effect } from 'effect'
import { Digest } from 'effect/crypto'

const encoder = new TextEncoder()

export const hash = (input: Uint8Array | string) =>
  Effect.gen(function* () {
    const digest = yield* Digest.Digest

    return yield* digest.digestHex(
      Digest.sha256,
      typeof input === 'string' ? encoder.encode(input) : input,
    )
  })
