<template>
  <div class="ls-panel w-full max-w-3xl mx-auto my-1">
    <HeaderBar
      :world="store.data.世界"
      :protagonist="store.data.主角"
      :xiaomei="store.data.小魅"
      :expanded="expanded"
      @toggle="expanded = !expanded"
    />

    <div v-show="expanded" class="p-3 space-y-3">
      <!-- 标签切换 -->
      <nav class="ls-tabs flex gap-1.5 p-1 rounded-lg">
        <button
          type="button"
          class="ls-tab-btn flex-1 py-1.5 px-2.5 rounded-md text-xs font-medium transition-all"
          :class="{ 'ls-tab-active': activeTab === 'targets' }"
          @click="activeTab = 'targets'"
        >
          <i class="fa-solid fa-venus mr-1.5"></i>
          猎艳档案
          <span class="ls-tab-count ml-1">{{ targetCount }}</span>
        </button>

        <button
          type="button"
          class="ls-tab-btn flex-1 py-1.5 px-2.5 rounded-md text-xs font-medium transition-all"
          :class="{ 'ls-tab-active': activeTab === 'system' }"
          @click="activeTab = 'system'"
        >
          <i class="fa-solid fa-sparkles mr-1.5"></i>
          小魅与商城
          <span class="ls-tab-count ml-1">{{ shopCount }}</span>
        </button>
      </nav>

      <!-- 内容区 -->
      <TargetList v-if="activeTab === 'targets'" :targets="store.data.已接触女性" />
      <SystemPanel v-else :xiaomei="store.data.小魅" :shop="store.data.主角.商城已兑换" />
    </div>
  </div>
</template>

<script setup lang="ts">
import HeaderBar from './components/HeaderBar.vue';
import SystemPanel from './components/SystemPanel.vue';
import TargetList from './components/TargetList.vue';
import { useDataStore } from './store';

const store = useDataStore();

const expanded = ref(false);
const activeTab = ref<'targets' | 'system'>('targets');

const targetCount = computed(() => Object.keys(store.data.已接触女性).length);
const shopCount = computed(() => Object.keys(store.data.主角.商城已兑换).length);
</script>

<style scoped>
.ls-tabs {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--c-border-subtle);
}

.ls-tab-btn {
  color: var(--c-text-muted);
  background: transparent;
  border: none;
  cursor: pointer;
}

.ls-tab-btn:hover {
  color: var(--c-text-main);
}

.ls-tab-active {
  background: var(--c-primary-soft);
  color: var(--c-text-main);
  box-shadow: inset 0 0 0 1px var(--c-border);
}

.ls-tab-count {
  display: inline-block;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
  background: rgba(255, 255, 255, 0.08);
}
</style>
