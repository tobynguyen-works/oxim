import type { AvifConfig, PNGLosslessOptions, PngQuantOptions } from '@napi-rs/image'
import { Context } from 'effect'
import type { Simplify } from 'effect/Types'

import pkg from '../package.json'

type Lossless<Options = unknown> = Simplify<{ method: 'lossless' } & Options>
type Lossy<Options> = Simplify<{ method: 'lossy' } & Options>

export type LosslessCompressorOptions = Lossless

export type AvifLosslessCompressorOptions = Lossless<Omit<AvifConfig, 'quality' | 'alphaQuality'>>
export type AvifLossyCompressorOptions = Lossy<AvifConfig>
export type AvifCompressorOptions = AvifLosslessCompressorOptions | AvifLossyCompressorOptions

export type JpegCompressorOptions = { quality: number }

export type PngLosslessCompressorOptions = Lossless<PNGLosslessOptions>
export type PngLossyCompressorOptions = Lossy<PngQuantOptions>
export type PngCompressorOptions = PngLosslessCompressorOptions | PngLossyCompressorOptions

export type WebpLossyCompressorOptions = Lossy<{ quality: number }>
export type WebpCompressorOptions = LosslessCompressorOptions | WebpLossyCompressorOptions

export type Config = {
  concurrency: number | 'unbounded'
  png: PngCompressorOptions
  jpeg: JpegCompressorOptions
  webp: WebpCompressorOptions
  avif: AvifCompressorOptions
}
export const defaultConfig: Config = {
  concurrency: 'unbounded',
  png: {
    method: 'lossy',
    maxQuality: 80,
    minQuality: 70,
  },
  jpeg: {
    quality: 80,
  },
  webp: {
    method: 'lossy',
    quality: 80,
  },
  avif: {
    method: 'lossy',
    quality: 80,
  },
}

export class ConfigService extends Context.Service<ConfigService, Config>()(`${pkg.name}/Config`) {}
