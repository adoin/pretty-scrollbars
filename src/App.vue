<script setup lang="ts">
import DemoSection from './components/DemoSection.vue'
import NativeVsOverlayDemo from './components/demos/NativeVsOverlayDemo.vue'
import GradientHandleDemo from './components/demos/GradientHandleDemo.vue'
import AxisAsymmetricDemo from './components/demos/AxisAsymmetricDemo.vue'
import AutoHideDemo from './components/demos/AutoHideDemo.vue'
import HitAreaDemo from './components/demos/HitAreaDemo.vue'
import SvgFilterDemo from './components/demos/SvgFilterDemo.vue'
import ClickScrollTuneDemo from './components/demos/ClickScrollTuneDemo.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-100 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
    <header class="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div class="mx-auto max-w-3xl px-4 py-10">
        <h1 class="text-2xl text-slate-900 font-semibold tracking-tight md:text-3xl dark:text-white">
          原生滚动条做不到什么？
        </h1>
        <p class="mt-2 max-w-2xl text-slate-600 text-sm leading-relaxed dark:text-slate-400">
          本仓库只收集<strong>原生滚动条在标准或跨浏览器下不具备、或无法由页面统一配置</strong>的样式与交互，并用
          <a
            class="text-indigo-600 underline decoration-indigo-300 underline-offset-2 dark:text-indigo-400"
            href="https://github.com/KingSora/OverlayScrollbars"
            rel="noreferrer"
            target="_blank"
          >KingSora/OverlayScrollbars</a>
          （DOM 浮层 + CSS 变量 + 选项 API）做对照实现。技术栈：TypeScript、Vue 3、UnoCSS。
        </p>
        <p class="mt-3 max-w-2xl text-slate-500 text-xs leading-relaxed dark:text-slate-500">
          不包含「用 WebKit 伪类也能凑合」的能力（例如仅靠
          <code class="text-slate-600 dark:text-slate-400">::-webkit-scrollbar-*</code>
          换背景），避免与「原生不支持」混淆。
        </p>
      </div>
    </header>

    <main class="mx-auto max-w-3xl space-y-6 px-4 py-8 pb-16">
      <DemoSection
        title="1. 浮层不占正文宽度 + 按 pointer 类型过滤"
        hint="左侧为布局对比；右侧 Overlay 可用 `scrollbars.pointers` 只接受 `mouse` / `pen` / `touch` 等（对应 PointerEvent.pointerType），原生滚动条没有等价配置。切换模式后非当前指针类型将无法拖动自定义滑条。"
      >
        <NativeVsOverlayDemo />
      </DemoSection>

      <DemoSection
        title="2. Firefox：无伪类自定义 + 复杂 thumb 外观"
        hint="`::-webkit-scrollbar-*` 在 Firefox 中不存在；`scrollbar-color` 能力极窄。多段渐变、外发光、细描边等组合在 Gecko 上无法按同一套 CSS 表达。"
      >
        <GradientHandleDemo />
      </DemoSection>

      <DemoSection
        title="3. 双轴各自一套尺寸/配色（变量 + 主题类）"
        hint="在单套主题类里用 `--os-size` 等对水平 / 垂直条分别赋值；标准里没有「横纵独立像素厚度」的通用属性，Chromium 也需拆多套伪元素规则，且 Firefox 仍无对应能力。"
      >
        <AxisAsymmetricDemo />
      </DemoSection>

      <DemoSection
        title="4. 自动隐藏策略与延迟（状态机）"
        hint="`autoHide: move` / `leave` 与 `autoHideDelay` 等由库实现；不是单靠 CSS 能表达的交互策略，也没有跨浏览器的标准滚动条 API。"
      >
        <AutoHideDemo />
      </DemoSection>

      <DemoSection
        title="5. 细滑块 + 扩大命中热区"
        hint="`--os-handle-interactive-area-offset`：视觉细、命中宽。原生没有等价标准属性或稳定跨引擎行为。"
      >
        <HitAreaDemo />
      </DemoSection>

      <DemoSection
        title="6. SVG `filter: url(#…)` 套在滑块上"
        hint="伪元素上的 `filter` 引用文档内 `<filter>` 在原生滚动条场景下不可用/不可靠；DOM 滑块是普通节点，可叠 `feDropShadow` 等。"
      >
        <SvgFilterDemo />
      </DemoSection>

      <DemoSection
        title="7. 点轨道滚动的时长/步长（页面可配）"
        hint="点击轨道触发的分页滚动，原生节奏完全由 UA 决定；页面没有标准方式声明动画时长。此处通过 `scrollbars.clickScroll` 回调把 `clickScrollDuration` 拉到约 1.6s 便于对比。"
      >
        <ClickScrollTuneDemo />
      </DemoSection>
    </main>
  </div>
</template>
