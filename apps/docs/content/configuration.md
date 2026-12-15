---
title: Configuration
description: Oxim shares the same configuration for bundler plugins.
---

<script>
import { FileCog } from "@lucide/vue";
export const frontmatter = { icon: FileCog };
</script>

## General

<auto-type-table path="../../../packages/core/src/config.ts" name="Config" />

## PNG Options

<Tabs :values="['Lossless', 'Lossy']">
  <Tab value="Lossless">
    <auto-type-table path="../../../packages/core/src/config.ts" name="PngLosslessCompressorOptions" />
  </Tab>
  <Tab value="Lossy">
    <auto-type-table path="../../../packages/core/src/config.ts" name="PngLossyCompressorOptions" />
  </Tab>
</Tabs>

## JPEG Options

<auto-type-table path="../../../packages/core/src/config.ts" name="JpegCompressorOptions" />

## WebP Options

<Tabs :values="['Lossless', 'Lossy']">
  <Tab value="Lossless">
    <auto-type-table path="../../../packages/core/src/config.ts" name="LosslessCompressorOptions" />
  </Tab>
  <Tab value="Lossy">
    <auto-type-table path="../../../packages/core/src/config.ts" name="WebpLossyCompressorOptions" />
  </Tab>
</Tabs>

## AVIF Options

<Tabs :values="['Lossless', 'Lossy']">
  <Tab value="Lossless">
    <auto-type-table path="../../../packages/core/src/config.ts" name="AvifLosslessCompressorOptions" />
  </Tab>
  <Tab value="Lossy">
    <auto-type-table path="../../../packages/core/src/config.ts" name="AvifLossyCompressorOptions" />
  </Tab>
</Tabs>
