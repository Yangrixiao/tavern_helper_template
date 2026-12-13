<template>
  <div class="scroll-shell">
    <WorldRealmHeader
      :collapsed="collapsed"
      @toggle-collapse="collapsed = !collapsed"
    />

    <div v-if="!collapsed" class="scroll-body">
      <TabNav v-model="activeTab" :tabs="tabs" />

      <div class="tab-panel">
        <RosterPanel v-if="activeTab === 'roster'" />
        <CultivationPanel v-else-if="activeTab === 'cultivation'" />
        <QuestRumorPanel v-else-if="activeTab === 'quests'" />
        <BagPanel v-else />
      </div>
    </div>

    <ActionChoicesBar />
  </div>
</template>

<script setup lang="ts">
import ActionChoicesBar from './components/ActionChoicesBar.vue';
import BagPanel from './components/BagPanel.vue';
import CultivationPanel from './components/CultivationPanel.vue';
import QuestRumorPanel from './components/QuestRumorPanel.vue';
import RosterPanel from './components/RosterPanel.vue';
import TabNav, { type TabItem } from './components/TabNav.vue';
import WorldRealmHeader from './components/WorldRealmHeader.vue';
import { useDataStore } from './store';

const store = useDataStore();

const collapsed = useLocalStorage<boolean>('zhuoyao_caiyin:collapsed', false);
const activeTab = useLocalStorage<string>('zhuoyao_caiyin:active_tab', 'roster');

const tabs = computed<TabItem[]>(() => {
  const rosterCount = Object.keys(store.data.采阴花名册.录册女子 || {}).length;
  const questCount = Object.keys(store.data.委托与情报.进行中事项 || {}).length;
  const bagCount = Object.keys(store.data.主角.随身行囊 || {}).length;

  return [
    {
      id: 'roster',
      label: '花名册',
      icon: 'fa-solid fa-venus-double',
      badge: rosterCount,
    },
    {
      id: 'cultivation',
      label: '修行',
      icon: 'fa-solid fa-yin-yang',
    },
    {
      id: 'quests',
      label: '委托',
      icon: 'fa-solid fa-scroll',
      badge: questCount,
    },
    {
      id: 'bag',
      label: '行囊',
      icon: 'fa-solid fa-sack-dollar',
      badge: bagCount,
    },
  ];
});
</script>

<style scoped>
.scroll-shell {
  position: relative;
  background:
    radial-gradient(circle at top right, rgba(201, 56, 68, 0.12), transparent 46%),
    linear-gradient(180deg, #1b1417 0%, var(--c-bg-canvas) 100%);
  border: 1px solid var(--c-border-strong);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(212, 162, 89, 0.18);
}

.scroll-shell::before,
.scroll-shell::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--c-primary), var(--c-accent), var(--c-primary), transparent);
  opacity: 0.78;
  pointer-events: none;
  z-index: 2;
}

.scroll-shell::before {
  top: 0;
}

.scroll-shell::after {
  bottom: 0;
}

.scroll-body {
  background: var(--c-bg-surface);
}

.tab-panel {
  padding: 12px 14px 14px;
}

@media (max-width: 520px) {
  .tab-panel {
    padding: 10px;
  }
}
</style>
