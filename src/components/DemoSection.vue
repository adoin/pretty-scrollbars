<script setup lang="ts">
defineProps<{
  title: string
  hint: string
}>()
</script>

<template>
  <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
    <h2 class="text-lg text-slate-800 font-semibold dark:text-slate-100">
      {{ title }}
    </h2>
    <p class="mt-1 text-sm text-slate-500 leading-relaxed dark:text-slate-400">
      {{ hint }}
    </p>
    <div class="mt-4">
      <slot />
    </div>
  </section>
</template>
