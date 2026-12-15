<script setup lang="ts">
import type { OGImageProps } from 'vuesho/og'

defineProps<OGImageProps>()
</script>

<template>
  <div
    :lang="site.lang"
    :dir="site.dir"
    style="
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 32px;
      width: 100%;
      height: 100%;
      background-color: white;
    "
  >
    <img src="/logo.svg" width="192" height="192" style="border-radius: 32px" />
    <p style="margin: 0; font-size: 192px; color: #000; font-family: Geist Mono">Oxim</p>
  </div>
</template>
