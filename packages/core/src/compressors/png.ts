import {
  losslessCompressPng,
  pngQuantize,
  type PNGLosslessOptions,
  type PngQuantOptions,
} from '@napi-rs/image'
import { tryPromise } from 'effect/Effect'
import { CannotCompressImageError } from '../errors'

export const pngLosslessCompressor = (
  buffer: Uint8Array,
  options: PNGLosslessOptions = { strip: true },
) =>
  tryPromise({
    try: () => losslessCompressPng(buffer, options),
    catch: (unknown) =>
      new CannotCompressImageError(unknown instanceof Error ? unknown.message : undefined),
  })

export const pngLossyCompressor = (
  buffer: Uint8Array<ArrayBufferLike>,
  options?: PngQuantOptions,
) =>
  tryPromise({
    try: () => pngQuantize(buffer, options),
    catch: (unknown) =>
      new CannotCompressImageError(unknown instanceof Error ? unknown.message : undefined),
  })
