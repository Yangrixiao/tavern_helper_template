<template>
  <div>
    <div class="section-title">进行中捉妖与猎艳事项</div>
    <div v-if="quests.length === 0" class="empty-tip">
      当前暂无进行中的捉妖委托，可去城隍庙、醉月楼或翻看遗物接单。
    </div>
    <div v-else class="list-stack">
      <div v-for="[title, q] in quests" :key="title" class="quest-card">
        <div class="quest-title">
          <span>{{ title }}</span>
          <span class="quest-src">{{ q.来源 }}</span>
        </div>
        <div class="quest-line"><strong>目标：</strong>{{ q.目标 }}</div>
        <div class="quest-line"><strong>报酬：</strong>{{ q.承诺报酬 }}</div>
        <div class="quest-line"><strong>进展：</strong>{{ q.进展 }}</div>
      </div>
    </div>

    <div class="rumor-box">
      <div class="section-title">临江江湖风闻</div>
      <div v-if="rumors.length === 0" class="empty-tip">暂无新风闻。</div>
      <div v-else class="rumor-list">
        <div v-for="(rumor, idx) in rumors" :key="idx" class="rumor-item">
          {{ rumor }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

const quests = computed(() => Object.entries(store.data.委托与情报.进行中事项 || {}));
const rumors = computed(() => store.data.世界.江湖风闻 || []);
</script>

<style scoped>
.section-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--c-primary);
  letter-spacing: 1px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.section-title::before {
  content: '';
  width: 3px;
  height: 12px;
  border-radius: 2px;
  background: var(--c-accent);
}

.list-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quest-card {
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border);
  border-radius: 7px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.quest-title {
  color: var(--c-primary);
  font-weight: 700;
  font-size: 13px;
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.quest-src {
  font-size: 11px;
  color: var(--c-text-muted);
  font-weight: 400;
}

.quest-line {
  font-size: 12px;
  color: var(--c-text-muted);
}

.quest-line strong {
  color: var(--c-text-primary);
  font-weight: 500;
}

.rumor-box {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed var(--c-border);
}

.rumor-item {
  position: relative;
  padding-left: 14px;
  font-size: 12px;
  color: var(--c-text-secondary);
  margin-bottom: 5px;
}

.rumor-item::before {
  content: '◆';
  position: absolute;
  left: 0;
  top: 1px;
  font-size: 8px;
  color: var(--c-accent);
}

.empty-tip {
  text-align: center;
  padding: 14px 8px;
  color: var(--c-text-muted);
  font-size: 12px;
  border: 1px dashed var(--c-border);
  border-radius: 7px;
}
</style>
