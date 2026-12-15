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
        if (config.avif.method === 'lossless') return compressors.avif.lossless(input, config.avif)
        return compressors.avif.lossy(input, config.avif)
      case 'png':
        if (config.png.method === 'lossless') return compressors.png.lossless(input, config.png)
        return compressors.png.lossy(input, config.png)
      case 'webp':
        if (config.webp.method === 'lossless') return compressors.webp.lossless(input)
        return compressors.webp.lossy(input, config.webp.quality)
      default:
        return compressors.jpeg(input, config.jpeg.quality)
    }
  })
