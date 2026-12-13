<template>
  <div class="tabs-nav">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      class="tab-btn"
      :class="{ active: modelValue === tab.id }"
      @click="emit('update:modelValue', tab.id)"
    >
      <i :class="tab.icon" class="tab-icon"></i>
      <span>{{ tab.label }}</span>
      <span v-if="tab.badge !== undefined" class="tab-count">{{ tab.badge }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
export interface TabItem {
  id: string;
  label: string;
  icon: string;
  badge?: number | string;
}

defineProps<{
  modelValue: string;
  tabs: TabItem[];
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<style scoped>
.tabs-nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid var(--c-border);
  background: rgba(20, 15, 18, 0.74);
}

.tab-btn {
  border: none;
  background: transparent;
  color: var(--c-text-muted);
  padding: 9px 6px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  position: relative;
  transition: color 0.2s ease, background 0.2s ease;
}

.tab-btn:hover {
  color: var(--c-text-primary);
  background: rgba(255, 255, 255, 0.03);
}

.tab-btn.active {
  color: var(--c-primary);
  background: rgba(212, 162, 89, 0.09);
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  left: 14%;
  right: 14%;
  bottom: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--c-accent), var(--c-primary));
}

.tab-icon {
  font-size: 11.5px;
}

.tab-count {
  font-size: 10.5px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--c-primary-soft);
  color: var(--c-primary);
}
</style>
