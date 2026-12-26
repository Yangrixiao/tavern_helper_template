<template>
  <div class="space-y-2.5">
    <div v-if="entries.length === 0" class="ls-empty-state rounded-xl px-4 py-6 text-center">
      <div class="text-lg mb-1.5 opacity-80" style="color: var(--c-primary)">
        <i class="fa-solid fa-radar"></i>
      </div>
      <p class="text-xs font-medium mb-1">暂无已扫描目标</p>
      <p class="text-[11px]" style="color: var(--c-text-muted)">
        「哼，别光发呆呀宿主，快去洛圣都街头物色第一位猎物吧～」
      </p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
      <TargetCard
        v-for="([name, target], idx) in entries"
        :key="name"
        :name="name"
        :target="target"
        :default-open="entries.length === 1 && idx === 0"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';
import TargetCard from './TargetCard.vue';

const props = defineProps<{
  targets: Schema['已接触女性'];
}>();

const tierOrder: Record<string, number> = { S: 0, A: 1, B: 2, C: 3 };

const entries = computed(() =>
  Object.entries(props.targets).sort((a, b) => {
    const diff = (tierOrder[a[1].评级] ?? 9) - (tierOrder[b[1].评级] ?? 9);
    if (diff !== 0) return diff;
    return b[1].堕落值 + b[1].好感度 - (a[1].堕落值 + a[1].好感度);
  }),
);
</script>

<style scoped>
.ls-empty-state {
  background: var(--c-bg-surface);
  border: 1px dashed var(--c-border);
}
</style>
