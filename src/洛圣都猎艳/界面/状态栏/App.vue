<template>
  <div
    class="studio-shell"
    :class="{
      'is-open': isOpen,
      'mode-live': isLive,
      'mode-shooting': isShooting,
      'risk-high': risk >= 66,
    }"
  >
    <TopHeader :is-open="isOpen" @toggle="isOpen = !isOpen" />
    <LiveBanner v-if="isLive" />

    <div v-if="isOpen" class="workspace">
      <div class="tab-nav">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="tab-btn"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          <i class="fa-solid" :class="tab.icon"></i>
          <span>{{ tab.label }}</span>
          <span v-if="tab.badge !== undefined" class="tab-badge">{{ tab.badge }}</span>
        </button>
      </div>
      <div class="tab-body">
        <OverviewTab v-if="activeTab === 'overview'" />
        <IntelTab v-else-if="activeTab === 'intel'" />
        <RosterTab v-else-if="activeTab === 'roster'" />
        <WorksTab v-else />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core';
import { computed, ref } from 'vue';
import IntelTab from './components/IntelTab.vue';
import LiveBanner from './components/LiveBanner.vue';
import OverviewTab from './components/OverviewTab.vue';
import RosterTab from './components/RosterTab.vue';
import TopHeader from './components/TopHeader.vue';
import WorksTab from './components/WorksTab.vue';
import { useDataStore } from './store';

type TabKey = 'overview' | 'intel' | 'roster' | 'works';

const store = useDataStore();
const isOpen = ref(false);
const activeTab = useLocalStorage<TabKey>('ls_hunt_status:active_tab', 'overview');

const isLive = computed(
  () => store.data.博主账号.直播间状态.是否开播 || store.data.世界.当前状态 === '直播中',
);
const isShooting = computed(() => !isLive.value && store.data.世界.当前状态 === '拍摄中');
const risk = computed(() => store.data.情报网.掉马风险);

const tabs = computed(() => {
  const intel = store.data.情报网;
  const intelCount = intel.线上自荐.length + intel.负债线索.length + intel.校园八卦.length;
  const rosterCount = Object.keys(store.data.女伴花名册 || {}).length;
  const worksCount = store.data.博主账号.已发布作品.length;

  return [
    { key: 'overview' as const, label: '频道与直播', icon: 'fa-tower-broadcast' },
    { key: 'intel' as const, label: '情报网', icon: 'fa-satellite-dish', badge: intelCount },
    { key: 'roster' as const, label: '女伴花名册', icon: 'fa-heart', badge: rosterCount },
    { key: 'works' as const, label: '已发作品', icon: 'fa-film', badge: worksCount },
  ];
});
</script>

<style scoped>
.workspace {
  border-top: 1px solid var(--c-border);
}

.tab-nav {
  display: flex;
  gap: 2px;
  padding: 6px 10px 0;
  background: rgba(0, 0, 0, 0.22);
  border-bottom: 1px solid var(--c-border);
  overflow-x: auto;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--c-text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.18s ease, border-color 0.18s ease;
}

.tab-btn:hover {
  color: var(--c-text);
}

.tab-btn.active {
  color: var(--c-text);
  border-bottom-color: var(--c-primary);
}

.tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 17px;
  height: 17px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  background: var(--c-surface-soft);
  color: var(--c-text-muted);
}

.tab-btn.active .tab-badge {
  background: var(--c-primary-soft);
  color: var(--c-primary);
}

.tab-body {
  padding: 12px 14px 14px;
}
</style>
