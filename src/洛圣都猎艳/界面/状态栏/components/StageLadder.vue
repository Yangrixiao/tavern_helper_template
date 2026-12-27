<template>
  <div class="ladder">
    <div class="ladder-head">
      <span class="ladder-cap">阶段阶梯</span>
      <span class="ladder-next">{{ nextText }}</span>
    </div>

    <div class="ladder-steps">
      <div
        v-for="(stage, index) in STAGES"
        :key="stage"
        class="ladder-step"
        :class="{ 'is-past': index < current, 'is-current': index === current }"
      >
        <span class="ladder-tick"></span>
        <span class="ladder-name">{{ stage }}</span>
        <span class="ladder-floor">{{ stageFloorText(stage) }}</span>
      </div>
    </div>

    <div class="ladder-track">
      <div class="ladder-fill" :style="{ width: `${progress}%` }"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  STAGES,
  STAGE_FLOOR,
  formatInt,
  nextStageOf,
  stageFloorText,
  stageIndexOf,
  stageProgress,
  type Stage,
} from '../format';

const props = defineProps<{ stage: Stage; fans: number }>();

const current = computed(() => stageIndexOf(props.stage));
const progress = computed(() => stageProgress(props.stage, props.fans));

const nextText = computed(() => {
  const next = nextStageOf(props.stage);
  if (!next) return '已在顶流 · 自己就是天花板';
  const gap = Math.max(0, STAGE_FLOOR[next] - props.fans);
  return `距「${next}」还差 ${formatInt(gap)} 粉 · ${Math.round(progress.value)}%`;
});
</script>

<style scoped>
.ladder {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed var(--c-border);
}

.ladder-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.ladder-cap {
  color: var(--c-text-muted);
  font-size: 10.5px;
  letter-spacing: 0.08em;
}

.ladder-next {
  color: var(--c-text-muted);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}

.ladder-steps {
  display: flex;
  position: relative;
  margin-bottom: 6px;
}

.ladder-steps::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 8%;
  right: 8%;
  height: 1px;
  background: var(--c-border-strong);
}

.ladder-step {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
}

.ladder-tick {
  position: relative;
  z-index: 1;
  display: block;
  width: 9px;
  height: 9px;
  border: 1.5px solid var(--c-border-strong);
  border-radius: 50%;
  background: var(--c-bg);
}

.ladder-step.is-past .ladder-tick {
  border-color: var(--c-primary);
  background: var(--c-primary);
  opacity: 0.65;
}

.ladder-step.is-current .ladder-tick {
  border-color: var(--c-primary);
  background: var(--c-primary);
  box-shadow: 0 0 0 3px var(--c-primary-soft);
}

.ladder-name {
  color: var(--c-text-faint);
  font-size: 10.5px;
  line-height: 1.4;
}

.ladder-floor {
  color: var(--c-text-faint);
  font-family: var(--font-mono);
  font-size: 9px;
  line-height: 1.3;
  opacity: 0.8;
}

.ladder-step.is-past .ladder-name {
  color: var(--c-text-muted);
}

.ladder-step.is-current .ladder-name {
  color: var(--c-primary);
  font-weight: 600;
}

.ladder-step.is-current .ladder-floor {
  color: var(--c-primary);
  opacity: 0.85;
}

.ladder-track {
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.ladder-fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, rgba(232, 162, 63, 0.35), var(--c-primary));
  box-shadow: 0 0 10px -2px var(--c-primary);
  transition: width 0.6s cubic-bezier(0.22, 0.61, 0.36, 1);
}
</style>
