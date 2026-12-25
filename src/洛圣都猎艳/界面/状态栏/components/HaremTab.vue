<template>
  <div class="harem-tab">
    <div v-if="haremEntries.length > 0" class="harem-grid">
      <article v-for="[name, girl] in haremEntries" :key="name" class="girl-card" :data-grade="girl.综合评级">
        <div class="girl-head">
          <div class="grade-seal" :data-grade="girl.综合评级">{{ girl.综合评级 }}</div>
          <div class="girl-identity">
            <h4 class="girl-name">{{ name }}</h4>
            <p class="girl-role">{{ girl.阶层与职业 || '未知身份' }}</p>
          </div>
        </div>

        <div class="vessel-plaque">
          <span class="plaque-label">
            <i class="fa-solid fa-scroll"></i>
            名器品鉴
          </span>
          <span class="plaque-val">{{ girl.名器与开发阶段 || '潜质待探' }}</span>
        </div>

        <div class="attitude-block">
          <div class="attitude-head">
            <span class="attitude-label">态度阶段</span>
            <span class="attitude-stage">{{ girl.态度阶段 }}</span>
          </div>
          <div class="stage-bar">
            <span
              v-for="(stage, idx) in STAGES"
              :key="stage"
              class="stage-seg"
              :class="{ filled: idx <= stageIndex(girl.态度阶段) }"
              :title="stage"
            ></span>
          </div>
        </div>

        <p v-if="girl.关系备注" class="girl-note">{{ girl.关系备注 }}</p>
      </article>
    </div>

    <div v-else class="empty-hint">
      <i class="fa-regular fa-heart"></i>
      后宫档案尚为空白，去洛圣都街头用「合欢法眼」发掘你的第一位目标吧
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const STAGES = ['警惕抗拒', '礼貌疏离', '动摇试探', '顺从迎合', '沉沦依赖', '彻底驯服'] as const;

const props = defineProps<{
  harem: Schema['后宫档案'];
}>();

const haremEntries = computed(() => Object.entries(props.harem));

function stageIndex(stage: string): number {
  const idx = STAGES.indexOf(stage as (typeof STAGES)[number]);
  return idx >= 0 ? idx : 1;
}
</script>

<style scoped>
.harem-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 10px;
}

.girl-card {
  padding: 12px 13px;
  border-radius: var(--radius-md);
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.girl-card[data-grade='S'] {
  border-color: var(--c-border-strong);
  background: linear-gradient(160deg, rgba(217, 164, 65, 0.12), var(--c-surface-elevated) 55%);
}

.girl-card[data-grade='A'] {
  border-color: rgba(225, 29, 100, 0.38);
}

.girl-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.grade-seal {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 800;
  border: 1px solid var(--c-border);
  background: rgba(255, 255, 255, 0.05);
  color: var(--c-text-secondary);
}

.grade-seal[data-grade='S'] {
  background: linear-gradient(135deg, #f3c969, #b87e1e);
  color: #1a1204;
  border-color: #ffe39c;
  box-shadow: 0 0 10px var(--c-accent-glow);
}

.grade-seal[data-grade='A'] {
  background: linear-gradient(135deg, var(--c-primary), #8c0f40);
  color: #fff;
  border-color: #ff77a8;
  box-shadow: 0 0 10px var(--c-primary-glow);
}

.grade-seal[data-grade='B'] {
  background: var(--c-info-soft);
  color: var(--c-info);
  border-color: rgba(96, 165, 250, 0.4);
}

.girl-identity {
  min-width: 0;
}

.girl-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--c-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.girl-role {
  font-size: 11px;
  color: var(--c-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.vessel-plaque {
  padding: 7px 9px;
  border-radius: var(--radius-sm);
  background: rgba(12, 11, 16, 0.55);
  border: 1px solid rgba(217, 164, 65, 0.24);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.plaque-label {
  font-size: 10px;
  color: var(--c-accent);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  letter-spacing: 0.04em;
}

.plaque-val {
  font-family: var(--font-serif);
  font-size: 12px;
  color: var(--c-text);
}

.attitude-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.attitude-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
}

.attitude-label {
  color: var(--c-text-muted);
}

.attitude-stage {
  color: #ff77a8;
  font-weight: 600;
}

.stage-bar {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
}

.stage-seg {
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  transition: background 0.25s ease;
}

.stage-seg.filled {
  background: linear-gradient(90deg, var(--c-primary), var(--c-accent));
}

.girl-note {
  font-size: 11px;
  color: var(--c-text-secondary);
  line-height: 1.45;
  padding-top: 6px;
  border-top: 1px dashed var(--c-border-subtle);
}

.empty-hint {
  padding: 20px 12px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.02);
  border: 1px dashed var(--c-border-subtle);
  color: var(--c-text-muted);
  font-size: 12px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
</style>
