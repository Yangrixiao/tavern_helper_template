<template>
  <div class="inventory-panel">
    <div v-if="allEntries.length === 0" class="empty-state">
      <i class="fa-solid fa-box-open empty-icon"></i>
      <p>行囊空空，可通过合欢宗系统商城兑换能力与物品</p>
    </div>

    <template v-else>
      <div v-if="categories.length > 1" class="filter-bar">
        <button
          type="button"
          class="filter-chip"
          :class="{ active: selectedCategory === '全部' }"
          @click="selectedCategory = '全部'"
        >
          全部 ({{ allEntries.length }})
        </button>
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="filter-chip"
          :class="{ active: selectedCategory === cat }"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="item-list">
        <div v-for="[name, item] in filteredEntries" :key="name" class="item-card">
          <div class="item-header">
            <div class="item-name">
              <i :class="categoryIcon(item.类别)" class="icon-primary"></i>
              <span>{{ name }}</span>
            </div>
            <div class="item-badges">
              <span class="badge badge-cat">{{ item.类别 }}</span>
              <span v-if="item.状态" class="badge badge-status">{{ item.状态 }}</span>
            </div>
          </div>
          <p class="item-effect">{{ item.效果 }}</p>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  items: Schema['主角']['持有能力与物品'];
}>();

const selectedCategory = ref('全部');

const allEntries = computed(() => Object.entries(props.items ?? {}));

const categories = computed(() => {
  const set = new Set<string>();
  for (const [, item] of allEntries.value) {
    if (item.类别) set.add(item.类别);
  }
  return Array.from(set);
});

const filteredEntries = computed(() => {
  if (selectedCategory.value === '全部') return allEntries.value;
  return allEntries.value.filter(([, item]) => item.类别 === selectedCategory.value);
});

function categoryIcon(cat: string): string {
  if (cat.includes('技能')) return 'fa-solid fa-wand-magic-sparkles';
  if (cat.includes('药')) return 'fa-solid fa-flask';
  if (cat.includes('权柄')) return 'fa-solid fa-crown';
  if (cat.includes('知识')) return 'fa-solid fa-book-open';
  if (cat.includes('情报')) return 'fa-solid fa-eye';
  return 'fa-solid fa-gem';
}
</script>

<style scoped>
.inventory-panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-bar {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.filter-chip {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  color: var(--c-text-muted);
  font: inherit;
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-chip:hover {
  border-color: var(--c-border);
  color: var(--c-text);
}

.filter-chip.active {
  background: var(--c-primary-soft);
  border-color: var(--c-primary);
  color: var(--c-primary);
  font-weight: 600;
}

.item-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-card {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.item-name {
  font-weight: 600;
  color: var(--c-text);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.item-badges {
  display: inline-flex;
  gap: 5px;
}

.badge {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
}

.badge-cat {
  background: var(--c-primary-soft);
  color: var(--c-primary);
}

.badge-status {
  background: var(--c-secondary-soft);
  color: var(--c-secondary);
}

.item-effect {
  font-size: 12px;
  color: var(--c-text-muted);
  line-height: 1.5;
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

.icon-primary {
  color: var(--c-primary);
}
</style>
