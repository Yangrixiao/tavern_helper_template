<template>
  <div class="quest-tab">
    <div v-if="questEntries.length > 0" class="quest-list">
      <article v-for="[title, quest] in questEntries" :key="title" class="quest-card" :class="{ done: quest.进度 === '已完成' }">
        <div class="quest-top">
          <div class="quest-title-wrap">
            <span class="status-pill" :class="quest.进度 === '已完成' ? 'is-done' : 'is-active'">
              <i :class="quest.进度 === '已完成' ? 'fa-solid fa-check' : 'fa-solid fa-bolt'"></i>
              {{ quest.进度 }}
            </span>
            <h4 class="quest-title">{{ title }}</h4>
          </div>
          <div class="reward-tag">
            <i class="fa-solid fa-dollar-sign"></i>
            <span>{{ quest.美金奖励.toLocaleString('zh-CN') }}</span>
          </div>
        </div>

        <div class="quest-rows">
          <div class="quest-row">
            <span class="row-label">目标特征</span>
            <span class="row-value">{{ quest.目标特征 || '待探索' }}</span>
          </div>
          <div class="quest-row">
            <span class="row-label">玩法要求</span>
            <span class="row-value">{{ quest.玩法要求 || '自由发挥' }}</span>
          </div>
          <div v-if="quest.解锁专属货位" class="quest-row unlock-row">
            <span class="row-label">
              <i class="fa-solid fa-key"></i>
              解锁货位
            </span>
            <span class="row-value unlock-val">{{ quest.解锁专属货位 }}</span>
          </div>
        </div>
      </article>
    </div>

    <div v-else class="empty-hint">
      <i class="fa-solid fa-crosshairs"></i>
      当前暂无进行中的猎艳任务，出门使用「合欢法眼」或等待系统刷新任务
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  quests: Schema['任务板']['当前任务'];
}>();

const questEntries = computed(() => Object.entries(props.quests));
</script>

<style scoped>
.quest-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quest-card {
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quest-card.done {
  border-color: rgba(52, 211, 153, 0.35);
  opacity: 0.85;
}

.quest-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.quest-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  flex-shrink: 0;
}

.status-pill.is-active {
  background: var(--c-primary-soft);
  color: #ff77a8;
  border: 1px solid rgba(225, 29, 100, 0.35);
}

.status-pill.is-done {
  background: var(--c-success-soft);
  color: var(--c-success);
  border: 1px solid rgba(52, 211, 153, 0.35);
}

.quest-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--c-text);
}

.reward-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--c-success-soft);
  color: var(--c-success);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
}

.quest-rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quest-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 12px;
}

.row-label {
  flex-shrink: 0;
  width: 64px;
  color: var(--c-text-muted);
  font-size: 11px;
}

.row-value {
  color: var(--c-text-secondary);
  line-height: 1.45;
}

.unlock-row {
  margin-top: 2px;
  padding-top: 6px;
  border-top: 1px dashed var(--c-border-subtle);
}

.unlock-row .row-label {
  color: var(--c-accent);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.unlock-val {
  color: var(--c-accent);
  font-weight: 600;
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
