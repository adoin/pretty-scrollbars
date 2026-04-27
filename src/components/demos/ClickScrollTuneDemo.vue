<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { toComponentOptions } from '../../overlayOptions'

/** 原生点轨道「 paging 」节奏由 UA 决定，页面无法声明动画时长；此处拉长到 ~1.6s 便于感受 */
const options = toComponentOptions({
  scrollbars: {
    theme: 'os-theme-clickscroll',
    autoHide: 'never',
    clickScroll: (_isHorizontal: boolean) => ({
      clickScrollDuration: 1600,
      clickScrollDistance: 0,
      clickPressDelay: 150,
      pressDistanceDuration: 90,
    }),
  },
})
</script>

<template>
  <div class="space-y-2">
    <p class="text-xs text-amber-900 leading-relaxed dark:text-amber-100/85">
      点<strong>竖条轨道</strong>（滑块上方或下方的槽）触发分页滚动时，原生行为由浏览器决定，开发者
      <strong>没有</strong>标准 API 去设定「这一段的缓动时长、步长」等。OverlayScrollbars 可通过
      <code class="text-amber-800 dark:text-amber-200">scrollbars.clickScroll</code>
      传入函数返回 <code class="text-amber-800 dark:text-amber-200">clickScrollDuration</code> 等。
    </p>
    <OverlayScrollbarsComponent
      defer
      :options="options"
      class="h-48 w-full max-w-md border border-slate-200 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-900"
    >
      <div class="p-3 text-sm text-slate-600 space-y-2 dark:text-slate-300">
        <p class="font-medium text-slate-800 dark:text-slate-100">
          试：点击右侧轨道空白处 — 视口会约 1.6 秒内滚到下一屏（本 demo 故意放慢）。
        </p>
        <p v-for="n in 40" :key="n">段落 {{ n }} — 需要足够高度才出现竖条轨道。</p>
      </div>
    </OverlayScrollbarsComponent>
  </div>
</template>
