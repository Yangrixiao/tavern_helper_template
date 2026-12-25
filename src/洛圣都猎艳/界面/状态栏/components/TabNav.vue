<template>
  <nav class="tab-nav" role="tablist">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      class="tab-item"
      :class="{ active: modelValue === tab.id }"
      :aria-selected="modelValue === tab.id"
      @click="$emit('update:modelValue', tab.id)"
    >
      <i :class="tab.icon"></i>
      <span>{{ tab.label }}</span>
      <span v-if="tab.count > 0" class="tab-count">{{ tab.count }}</span>
      <span v-if="tab.highlight" class="tab-dot" title="有任务专属货位"></span>
    </button>
  </nav>
</template>

<script setup lang="ts">
export type TabId = 'profile' | 'quests' | 'shop' | 'harem';

export interface TabMeta {
  id: TabId;
  label: string;
  icon: string;
  count: number;
  highlight?: boolean;
}

defineProps<{
  modelValue: TabId;
  tabs: TabMeta[];
}>();

defineEmits<{
  'update:modelValue': [value: TabId];
}>();
</script>

<style scoped>
.tab-nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 10px 12px 0;
  background: var(--c-surface);
}

.tab-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 8px 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--c-border-subtle);
  background: var(--c-surface-elevated);
  color: var(--c-text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-item:hover {
  color: var(--c-text);
  background: var(--c-surface-hover);
}

.tab-item.active {
  color: var(--c-text);
  background: linear-gradient(135deg, var(--c-primary-soft), var(--c-accent-soft));
  border-color: var(--c-border-strong);
  box-shadow: 0 0 10px rgba(225, 29, 100, 0.18);
}

.tab-item.active i {
  color: var(--c-accent);
}

.tab-count {
  font-size: 10px;
  font-family: var(--font-mono);
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: var(--c-text-secondary);
}

.tab-item.active .tab-count {
  background: var(--c-primary);
  color: #fff;
}

.tab-dot {
  position: absolute;
  top: 4px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 6px var(--c-accent);
}

@media (max-width: 480px) {
  .tab-nav {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
