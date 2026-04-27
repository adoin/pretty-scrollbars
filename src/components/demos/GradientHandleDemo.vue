<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { toComponentOptions } from '../../overlayOptions'

const options = toComponentOptions({
  scrollbars: {
    theme: 'os-theme-gradient',
    autoHide: 'never',
    clickScroll: true,
    dragScroll: true,
  },
})
</script>

<template>
  <OverlayScrollbarsComponent
    defer
    :options="options"
    class="h-52 w-full max-w-md border border-slate-200 rounded-xl bg-slate-900 dark:border-slate-600"
  >
    <div class="p-4 text-sm text-slate-200 space-y-3">
      <p>
        滑块使用多段
        <code class="text-cyan-300">linear-gradient</code>
        与描边、光晕，这在 Firefox
        的 <code class="text-cyan-300">scrollbar-color</code> 体系里基本做不到同等效果，WebKit
        伪类在各浏览器上差异也很大。
      </p>
      <p v-for="n in 18" :key="n" class="text-slate-400">
        行 {{ n }} — 滚动查看渐变色与 hover/active 态。
      </p>
    </div>
  </OverlayScrollbarsComponent>
</template>
