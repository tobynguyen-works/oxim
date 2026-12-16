import { Transformer, type AvifConfig } from '@napi-rs/image'
import { tryPromise } from 'effect/Effect'

import { CannotCompressImageError } from '../errors'

export const avifLosslessCompressor = (
  buffer: Uint8Array,
  options?: Omit<AvifConfig, 'quality' | 'alphaQuality'>,
) =>
  tryPromise({
    try: () => new Transformer(buffer).avif({ ...options, quality: 100, alphaQuality: 100 }),
    catch: (unknown) =>
      new CannotCompressImageError(unknown instanceof Error ? unknown.message : undefined),
  })

export const avifLossyCompressor = (buffer: Uint8Array<ArrayBufferLike>, options?: AvifConfig) =>
  tryPromise({
    try: () => new Transformer(buffer).avif({ ...options }),
    catch: (unknown) =>
      new CannotCompressImageError(unknown instanceof Error ? unknown.message : undefined),
  })
