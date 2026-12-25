<template>
  <div class="quest-panel">
    <div v-if="questEntries.length === 0" class="empty-state">
      <i class="fa-solid fa-scroll empty-icon"></i>
      <p>暂无进行中的猎艳或宗门任务</p>
    </div>

    <div v-else class="quest-list">
      <div v-for="[name, quest] in questEntries" :key="name" class="quest-card">
        <div class="quest-header">
          <div class="quest-name">
            <i class="fa-solid fa-crosshairs icon-accent"></i>
            <span>{{ name }}</span>
          </div>
          <div class="quest-badges">
            <span v-if="quest.玩法标签" class="badge badge-tag">{{ quest.玩法标签 }}</span>
            <span v-if="quest.阶段" class="badge badge-stage">{{ quest.阶段 }}</span>
          </div>
        </div>

        <div class="quest-goal">
          <span class="label">目标</span>
          <span>{{ quest.目标 }}</span>
        </div>

        <div v-if="quest.奖励" class="quest-reward">
          <i class="fa-solid fa-gift icon-primary"></i>
          <span>{{ quest.奖励 }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  quests: Schema['世界']['当前任务'];
}>();

const questEntries = computed(() => Object.entries(props.quests ?? {}));
</script>

<style scoped>
.quest-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quest-card {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  border-left: 3px solid var(--c-accent);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quest-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.quest-name {
  font-weight: 600;
  color: var(--c-text);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.quest-badges {
  display: inline-flex;
  gap: 5px;
  flex-wrap: wrap;
}

.badge {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
  font-weight: 500;
}

.badge-tag {
  background: var(--c-accent-soft);
  color: var(--c-accent);
  border: 1px solid rgba(232, 63, 111, 0.3);
}

.badge-stage {
  background: var(--c-secondary-soft);
  color: var(--c-secondary);
  border: 1px solid rgba(45, 212, 191, 0.3);
}

.quest-goal {
  font-size: 12.5px;
  color: var(--c-text);
  display: flex;
  gap: 6px;
  align-items: baseline;
}

.label {
  flex-shrink: 0;
  font-size: 11px;
  color: var(--c-text-muted);
  background: rgba(255, 255, 255, 0.06);
  padding: 0 5px;
  border-radius: 4px;
}

.quest-reward {
  font-size: 12px;
  color: var(--c-primary);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--c-primary-soft);
  padding: 4px 8px;
  border-radius: 6px;
}

.empty-state {
  text-align: center;
  padding: 24px 12px;
  color: var(--c-text-muted);
}

.empty-icon {
  font-size: 22px;
  color: var(--c-text-dim);
  margin-bottom: 6px;
}

.icon-accent {
  color: var(--c-accent);
}

.icon-primary {
  color: var(--c-primary);
}
</style>
