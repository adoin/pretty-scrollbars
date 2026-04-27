<script setup lang="ts">
import { computed, ref } from 'vue'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { toComponentOptions } from '../../overlayOptions'

const line =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 同宽对比：原生滚动条往往会占用内容区宽度（尤其 Windows 经典样式），浮层滚动条不挤占正文。'

/** 原生无法按 PointerEvent.pointerType 过滤「谁可以操作滚动条」 */
type PointerFilter = 'all' | 'mouse' | 'pen' | 'touch'

const pointerFilter = ref<PointerFilter>('all')

const overlayOptions = computed(() =>
  toComponentOptions({
    scrollbars: {
      theme: 'os-theme-gutter-compare',
      autoHide: 'never',
      pointers: pointerFilter.value === 'all' ? null : [pointerFilter.value],
    },
  }),
)

/** 宿主 cursor：与当前「允许的 pointer 类型」呼应，便于肉眼区分模式 */
const overlayCursorClass = computed(() => {
  switch (pointerFilter.value) {
    case 'touch':
      return 'cursor-crosshair'
    case 'pen':
      return 'cursor-cell'
    case 'mouse':
      return 'cursor-default'
    default:
      return ''
  }
})

const pointerHint = computed(() => {
  switch (pointerFilter.value) {
    case 'all':
      return '当前：接受 mouse / pen / touch（默认）。'
    case 'mouse':
      return '当前：仅 mouse。触控笔、触摸屏拖动滑条应被忽略（桌面用鼠标试）。'
    case 'pen':
      return '当前：仅 pen。鼠标拖动滑条应被忽略（需支持触控笔的设备）。'
    case 'touch':
      return '当前：仅 touch。鼠标拖滑条应被忽略，可用浏览器设备模拟或触摸屏。'
    default:
      return ''
  }
})

const modes: { id: PointerFilter; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'mouse', label: '仅鼠标' },
  { id: 'pen', label: '仅笔' },
  { id: 'touch', label: '仅触摸' },
]
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      <span class="text-xs text-slate-600 shrink-0 dark:text-slate-400">右侧 Overlay 的指针类型（</span>
      <code class="text-xs text-indigo-700 dark:text-indigo-300">scrollbars.pointers</code>
      <span class="text-xs text-slate-600 dark:text-slate-400">）：</span>
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="m in modes"
          :key="m.id"
          class="rounded-lg border px-2.5 py-1 text-xs transition-colors"
          :class="
            pointerFilter === m.id
              ? 'border-indigo-500 bg-indigo-50 text-indigo-900 dark:border-indigo-400 dark:bg-indigo-950/80 dark:text-indigo-100'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          "
          type="button"
          @click="pointerFilter = m.id"
        >
          {{ m.label }}
        </button>
      </div>
    </div>
    <p class="text-xs text-slate-500 leading-relaxed dark:text-slate-400">
      {{ pointerHint }}
    </p>

    <div class="grid gap-4 md:grid-cols-2">
      <div>
        <p class="mb-2 text-xs text-slate-500 font-medium uppercase tracking-wide">
          原生 overflow:auto
        </p>
        <div
          class="h-48 w-full max-w-sm border border-slate-300 rounded-lg bg-slate-50 font-mono text-xs leading-tight overflow-auto dark:border-slate-600 dark:bg-slate-800"
        >
          <p v-for="i in 40" :key="i" class="px-2 py-0.5 whitespace-nowrap">
            {{ i }}. {{ line }}
          </p>
        </div>
      </div>
      <div>
        <p class="mb-2 text-xs text-slate-500 font-medium uppercase tracking-wide">
          OverlayScrollbars
        </p>
        <OverlayScrollbarsComponent
          :key="pointerFilter"
          defer
          :options="overlayOptions"
          class="h-48 max-w-sm border border-slate-300 rounded-lg bg-slate-50 font-mono text-xs leading-tight transition-shadow dark:border-slate-600 dark:bg-slate-800"
          :class="[
            overlayCursorClass,
            {
              'ring-2 ring-amber-400/55 ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-900': pointerFilter === 'touch',
              'ring-2 ring-violet-400/55 ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-900': pointerFilter === 'pen',
              'ring-2 ring-sky-400/55 ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-900': pointerFilter === 'mouse',
            },
          ]"
        >
          <div class="p-1">
            <p v-for="i in 40" :key="i" class="px-1 py-0.5 whitespace-nowrap">
              {{ i }}. {{ line }}
            </p>
          </div>
        </OverlayScrollbarsComponent>
      </div>
    </div>
  </div>
</template>
