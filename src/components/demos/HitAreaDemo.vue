<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { toComponentOptions } from '../../overlayOptions'

const options = toComponentOptions({
  scrollbars: {
    theme: 'os-theme-hit',
    autoHide: 'never',
  },
})
</script>

<template>
  <div class="space-y-2">
    <p class="text-xs text-emerald-800 dark:text-emerald-300/90">
      <code class="text-emerald-600 dark:text-emerald-400">--os-handle-interactive-area-offset</code>
      在保留细滑块外观的同时扩大可点/可拖区域。原生 API 没有等价「视觉细、热区肥」的开关。
    </p>
    <OverlayScrollbarsComponent
      defer
      :options="options"
      class="h-40 w-48 border border-slate-200 rounded-lg bg-slate-100 dark:border-slate-600 dark:bg-slate-900"
    >
      <div class="p-2 text-sm text-slate-600 dark:text-slate-300 w-max">
        <p v-for="n in 30" :key="n" class="whitespace-nowrap pr-2">
          很细的滑条，但可尝试按在轨道空白处或靠近滑块边缘拖动 — 热区被放大。
        </p>
      </div>
    </OverlayScrollbarsComponent>
  </div>
</template>
