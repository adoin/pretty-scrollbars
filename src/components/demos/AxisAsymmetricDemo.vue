<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { toComponentOptions } from '../../overlayOptions'

const options = toComponentOptions({
  scrollbars: {
    theme: 'os-theme-axis',
    autoHide: 'never',
  },
  overflow: {
    x: 'scroll',
    y: 'scroll',
  },
})
</script>

<template>
  <OverlayScrollbarsComponent
    defer
    :options="options"
    class="h-56 w-full max-w-md border border-slate-200 rounded-lg bg-slate-950 dark:border-slate-600"
  >
    <div class="min-h-[120%] min-w-[200%] p-3">
      <div class="grid grid-cols-6 gap-2 text-xs text-slate-300">
        <div
          v-for="c in 36"
          :key="c"
          class="h-10 rounded border border-slate-700 flex items-center justify-center bg-slate-900"
        >
          {{ c }}
        </div>
      </div>
      <p class="mt-3 text-slate-400 text-xs max-w-prose">
        通过主题类分别设置
        <code class="text-sky-300">.os-scrollbar-horizontal</code> 与
        <code class="text-pink-300">.os-scrollbar-vertical</code> 上的
        <code class="text-emerald-300">--os-size</code> 等变量，横纵可以不同厚度与配色；仅依赖
        <code class="text-emerald-300">::-webkit-scrollbar</code> 时很难对两个轴做独立像素级控制。
      </p>
    </div>
  </OverlayScrollbarsComponent>
</template>
