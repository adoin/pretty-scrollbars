<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { toComponentOptions } from '../../overlayOptions'

const options = toComponentOptions({
  scrollbars: {
    theme: 'os-theme-svgfilter',
    autoHide: 'never',
  },
})
</script>

<template>
  <div class="space-y-3">
    <p class="text-xs text-slate-600 leading-relaxed dark:text-slate-300/95">
      原生滚动条无法对 thumb 使用
      <code class="text-cyan-700 dark:text-cyan-300">filter: url(#…)</code>
      引用文档内 SVG
      <code class="text-cyan-700 dark:text-cyan-300">&lt;filter&gt;</code>
      。此处仅处理滑块：双层柔和
      <code class="text-cyan-700 dark:text-cyan-300">feDropShadow</code>
      （青 + 靛）叠在图形下方，轨道保持清晰渐变、不再整体糊成一片。
    </p>

    <svg
      class="pointer-events-none absolute h-0 w-0 overflow-hidden"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="ps-os-svgfilter-thumb-bloom"
          x="-55%"
          y="-55%"
          width="210%"
          height="210%"
          color-interpolation-filters="sRGB"
        >
          <!-- 外层极淡的冷色光晕 -->
          <feDropShadow
            in="SourceGraphic"
            dx="0"
            dy="0"
            stdDeviation="3.2"
            flood-color="#22d3ee"
            flood-opacity="0.22"
            result="glowFar"
          />
          <!-- 内层更紧的靛紫光，让 pill 有体积感 -->
          <feDropShadow
            in="SourceGraphic"
            dx="0"
            dy="0.5"
            stdDeviation="1.6"
            flood-color="#818cf8"
            flood-opacity="0.32"
            result="glowNear"
          />
          <feMerge>
            <feMergeNode in="glowFar" />
            <feMergeNode in="glowNear" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>

    <OverlayScrollbarsComponent
      defer
      :options="options"
      class="h-48 w-full max-w-md border border-slate-200/80 rounded-2xl bg-slate-950 shadow-inner dark:border-slate-700/80"
    >
      <div class="p-4 text-sm text-slate-200 space-y-2">
        <p>
          滤镜只加在
          <code class="text-cyan-200/90">.os-scrollbar-handle</code>
          ，轨道仍由 CSS 变量控制，层次更干净。
        </p>
        <p v-for="n in 22" :key="n" class="text-slate-500">
          行 {{ n }} — 上下滚动查看竖条滑块边缘的柔光。
        </p>
      </div>
    </OverlayScrollbarsComponent>
  </div>
</template>

<style scoped>
:deep(.os-theme-svgfilter.os-scrollbar .os-scrollbar-handle) {
  filter: url(#ps-os-svgfilter-thumb-bloom);
}
</style>
