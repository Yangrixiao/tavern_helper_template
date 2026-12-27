<template>
  <span
    class="meter"
    :class="`tone-${tone}`"
    role="progressbar"
    :aria-valuenow="value"
    aria-valuemin="0"
    :aria-valuemax="max"
  >
    <span class="meter-fill" :style="{ width: `${percent}%` }"></span>
  </span>
</template>

<script setup lang="ts">
import type { Tone } from '../format';

const props = withDefaults(
  defineProps<{
    value: number;
    max?: number;
    tone?: Tone;
  }>(),
  { max: 100, tone: 'primary' },
);

const percent = computed(() => {
  if (props.max <= 0) return 0;
  return Math.max(0, Math.min(100, (props.value / props.max) * 100));
});
</script>

<style scoped>
.meter {
  display: block;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
}

.meter-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--tone, var(--c-primary));
  box-shadow: 0 0 10px -2px var(--tone, var(--c-primary));
  transition: width 0.5s cubic-bezier(0.22, 0.61, 0.36, 1);
}
</style>
