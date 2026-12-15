import { Context } from 'effect'
import pkg from '../package.json'
import type { AvifConfig, PNGLosslessOptions, PngQuantOptions } from '@napi-rs/image'
import type { Simplify } from 'effect/Types'

type CompressionMode<Lossy, Lossless = unknown> =
  | Simplify<{ method: 'lossless' } & Lossless>
  | Simplify<{ method: 'lossy' } & Lossy>

export type AvifCompressorOptions = CompressionMode<
  AvifConfig,
  Omit<AvifConfig, 'quality' | 'alphaQuality'>
>
export type JpegCompressorOptions = { quality: number }
export type PngCompressorOptions = CompressionMode<PngQuantOptions, PNGLosslessOptions>
export type WebpCompressorOptions = CompressionMode<JpegCompressorOptions>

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
