import type { PartialOptions } from 'overlayscrollbars'

/**
 * `overlayscrollbars` 的 `PartialOptions`（DeepPartial）与 `overlayscrollbars-vue` 组件
 * 对 `options` 的声明在 vue-tsc 下不完全一致，此处做单点断言；运行时与官方用法一致。
 */
export function toComponentOptions(partial: PartialOptions) {
  return partial as any
}
