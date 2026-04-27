<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { toComponentOptions } from '../../overlayOptions'

const options = toComponentOptions({
  scrollbars: {
    theme: 'os-theme-autohide',
    autoHide: 'move',
    autoHideDelay: 900,
    autoHideSuspend: false,
  },
})
</script>

<template>
  <div class="space-y-2">
    <p class="text-xs text-amber-700 dark:text-amber-400/90">
      将鼠标移入/移出区域，或滚动内容：滚动条会在空闲后按延迟隐藏。纯 CSS
      无法表达「离开宿主再计时隐藏」等交互策略。
    </p>
    <OverlayScrollbarsComponent
      defer
      :options="options"
      class="h-44 w-full max-w-md border border-slate-200 rounded-lg bg-white dark:border-slate-600 dark:bg-slate-800"
    >
      <div class="p-3 text-sm text-slate-600 space-y-2 dark:text-slate-300">
        <p v-for="n in 25" :key="n">段落 {{ n }} — 试停滚并移开指针观察自动消失。</p>
      </div>
    </OverlayScrollbarsComponent>
  </div>
</template>
