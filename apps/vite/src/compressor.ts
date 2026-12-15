import { Effect } from 'effect'
import {
  avifLosslessCompressor,
  avifLossyCompressor,
  ConfigService,
  jpegCompressor,
  pngLosslessCompressor,
  pngLossyCompressor,
  webpLosslessCompressor,
  webpLossyCompressor,
} from '@oxim/core'

export type Compressor = 'png' | 'jpeg' | 'avif' | 'webp'

const compressors = {
  png: { lossless: pngLosslessCompressor, lossy: pngLossyCompressor },
  jpeg: jpegCompressor,
  avif: { lossless: avifLosslessCompressor, lossy: avifLossyCompressor },
  webp: { lossless: webpLosslessCompressor, lossy: webpLossyCompressor },
}

export const compress = (input: Uint8Array<ArrayBufferLike>, compressor: Compressor) =>
  Effect.gen(function* () {
    const config = yield* ConfigService

    switch (compressor) {
      case 'avif':
        if (config.avif.method === 'lossless')
          return yield* compressors.avif.lossless(input, config.avif)
        return yield* compressors.avif.lossy(input, config.avif)
      case 'png':
        if (config.png.method === 'lossless')
          return yield* compressors.png.lossless(input, config.png)
        return yield* compressors.png.lossy(input, config.png)
      case 'webp':
        if (config.webp.method === 'lossless') return yield* compressors.webp.lossless(input)
        return yield* compressors.webp.lossy(input, config.webp.quality)
      default:
        return yield* compressors.jpeg(input, config.jpeg.quality)
    }
  })
