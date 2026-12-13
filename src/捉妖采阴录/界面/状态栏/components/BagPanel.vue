<template>
  <div>
    <div class="section-title">
      随身法器、信物与盘缠（现银 {{ silver }} 两）
    </div>

    <div v-if="items.length === 0" class="empty-tip">行囊空空如也。</div>
    <div v-else class="list-stack">
      <div v-for="[name, desc] in items" :key="name" class="bag-item">
        <span class="bag-name">{{ name }}</span>
        <span class="bag-desc">{{ desc }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

const silver = computed(() => store.data.主角.银两);
const items = computed(() => Object.entries(store.data.主角.随身行囊 || {}));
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

.bag-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border-radius: 7px;
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border);
}

.bag-name {
  color: var(--c-primary);
  font-weight: 600;
  font-size: 12.5px;
}

.bag-desc {
  color: var(--c-text-muted);
  font-size: 12px;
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
