import { compressJpeg } from '@napi-rs/image'
import { tryPromise } from 'effect/Effect'

import { CannotCompressImageError } from '../errors'

export const jpegCompressor = (buffer: Uint8Array<ArrayBufferLike>, quality: number = 80) =>
  tryPromise({
    try: () => compressJpeg(buffer, { quality }),
    catch: (unknown) =>
      new CannotCompressImageError(unknown instanceof Error ? unknown.message : undefined),
  })
