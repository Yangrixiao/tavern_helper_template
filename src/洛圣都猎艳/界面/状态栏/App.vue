<template>
  <div class="status-shell">
    <HeaderBar
      :time="store.data.世界.当前时间"
      :location="store.data.世界.当前地点"
      :usd="store.data.主角.美金"
      :points="store.data.主角.合欢点"
      :expanded="expanded"
      :badge-count="activeQuestCount"
      @toggle="expanded = !expanded"
    />

    <div v-if="expanded" class="panel-body">
      <TabNav v-model="activeTab" :tabs="tabs" />

      <main class="tab-content">
        <ProfileTab
          v-if="activeTab === 'profile'"
          :identities="store.data.主角.社会身份与猎场"
          :items="store.data.主角.已拥能力与道具"
        />
        <QuestTab v-else-if="activeTab === 'quests'" :quests="store.data.任务板.当前任务" />
        <ShopTab
          v-else-if="activeTab === 'shop'"
          :shop="store.data.商城"
          :current-points="store.data.主角.合欢点"
        />
        <HaremTab v-else :harem="store.data.后宫档案" />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import HaremTab from './components/HaremTab.vue';
import HeaderBar from './components/HeaderBar.vue';
import ProfileTab from './components/ProfileTab.vue';
import QuestTab from './components/QuestTab.vue';
import ShopTab from './components/ShopTab.vue';
import TabNav, { type TabId, type TabMeta } from './components/TabNav.vue';
import { useDataStore } from './store';

const store = useDataStore();

const expanded = ref(false);
const activeTab = ref<TabId>('profile');

const activeQuestCount = computed(
  () => Object.values(store.data.任务板.当前任务).filter(q => q.进度 === '进行中').length,
);

const exclusiveShopCount = computed(() => Object.keys(store.data.商城.任务专属货位 ?? {}).length);
const totalShopCount = computed(
  () => Object.keys(store.data.商城.常规货位 ?? {}).length + exclusiveShopCount.value,
);

const tabs = computed<TabMeta[]>(() => [
  {
    id: 'profile',
    label: '身份道具',
    icon: 'fa-solid fa-user-tie',
    count: Object.keys(store.data.主角.已拥能力与道具).length,
  },
  {
    id: 'quests',
    label: '任务板',
    icon: 'fa-solid fa-crosshairs',
    count: activeQuestCount.value,
  },
  {
    id: 'shop',
    label: '动态商城',
    icon: 'fa-solid fa-store',
    count: totalShopCount.value,
    highlight: exclusiveShopCount.value > 0,
  },
  {
    id: 'harem',
    label: '后宫档案',
    icon: 'fa-solid fa-heart',
    count: Object.keys(store.data.后宫档案).length,
  },
]);
</script>

<style scoped>
.status-shell {
  width: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--c-bg);
  border: 1px solid var(--c-border);
  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.45);
}

.panel-body {
  background: var(--c-surface);
}

.tab-content {
  padding: 12px 14px 14px;
}
</style>
