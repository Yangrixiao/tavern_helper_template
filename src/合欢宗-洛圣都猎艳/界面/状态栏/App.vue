<template>
  <div v-if="store.data" class="status-shell">
    <!-- 顶部常驻摘要栏 -->
    <header class="status-header" @click="isExpanded = !isExpanded">
      <div class="header-left">
        <div class="emblem" title="合欢宗系统">
          <i class="fa-solid fa-yin-yang"></i>
        </div>
        <div class="header-meta">
          <div class="meta-top">
            <span class="meta-time">{{ world.日期 }} · {{ world.时间段 }}</span>
            <span class="meta-zone" :class="zoneClass">{{ world.当前区域 }}</span>
          </div>
          <div class="meta-scene">
            <i class="fa-solid fa-location-dot scene-icon"></i>
            <span>{{ world.当前场景 }}</span>
          </div>
        </div>
      </div>

      <div class="header-right">
        <div class="currency-group">
          <span class="currency-pill currency-usd" title="美金">
            <i class="fa-solid fa-dollar-sign"></i>
            {{ protagonist.美金.toLocaleString() }}
          </span>
          <span class="currency-pill currency-pts" title="合欢点">
            <i class="fa-solid fa-fire"></i>
            {{ protagonist.合欢点.toLocaleString() }}
          </span>
        </div>
        <button type="button" class="toggle-btn" :aria-expanded="isExpanded" aria-label="展开或收起状态栏">
          <i class="fa-solid" :class="isExpanded ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
        </button>
      </div>
    </header>

    <!-- 展开主体 -->
    <section v-show="isExpanded" class="status-body">
      <nav class="tab-bar" role="tablist">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          role="tab"
          class="tab-btn"
          :class="{ active: activeTab === tab.id }"
          :aria-selected="activeTab === tab.id"
          @click="activeTab = tab.id"
        >
          <i :class="tab.icon"></i>
          <span>{{ tab.label }}</span>
          <span v-if="tab.count !== undefined && tab.count > 0" class="tab-count">{{ tab.count }}</span>
        </button>
      </nav>

      <div class="tab-content">
        <OverviewPanel
          v-if="activeTab === 'overview'"
          :world="world"
          :protagonist="protagonist"
          :quest-count="questCount"
          :item-count="itemCount"
          :character-count="characterCount"
          @switch-tab="activeTab = $event"
        />
        <QuestPanel v-else-if="activeTab === 'quests'" :quests="world.当前任务" />
        <InventoryPanel v-else-if="activeTab === 'inventory'" :items="protagonist.持有能力与物品" />
        <CharacterPanel v-else-if="activeTab === 'characters'" :characters="characters" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import CharacterPanel from './components/CharacterPanel.vue';
import InventoryPanel from './components/InventoryPanel.vue';
import OverviewPanel from './components/OverviewPanel.vue';
import QuestPanel from './components/QuestPanel.vue';
import { useDataStore } from './store';

type TabId = 'overview' | 'quests' | 'inventory' | 'characters';

const store = useDataStore();
const isExpanded = ref(false);
const activeTab = ref<TabId>('overview');

const world = computed(() => store.data.世界);
const protagonist = computed(() => store.data.主角);
const characters = computed(() => store.data.女性);

const questCount = computed(() => Object.keys(world.value?.当前任务 ?? {}).length);
const itemCount = computed(() => Object.keys(protagonist.value?.持有能力与物品 ?? {}).length);
const characterCount = computed(() => Object.keys(characters.value ?? {}).length);

const tabs = computed(() => [
  { id: 'overview' as TabId, label: '总览', icon: 'fa-solid fa-compass' },
  { id: 'quests' as TabId, label: '任务', icon: 'fa-solid fa-crosshairs', count: questCount.value },
  { id: 'inventory' as TabId, label: '资产', icon: 'fa-solid fa-gem', count: itemCount.value },
  { id: 'characters' as TabId, label: '红颜', icon: 'fa-solid fa-venus', count: characterCount.value },
]);

const zoneClass = computed(() => {
  switch (world.value?.当前区域) {
    case '顶流名利场':
      return 'zone-top';
    case '中产职场':
      return 'zone-mid';
    default:
      return 'zone-low';
  }
});
</script>

<style scoped>
.status-shell {
  width: 100%;
  max-width: 720px;
  margin: 4px auto;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 12px;
  overflow: hidden;
  box-shadow:
    0 6px 20px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(212, 168, 83, 0.16);
}

.status-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: linear-gradient(90deg, rgba(212, 168, 83, 0.1) 0%, rgba(21, 19, 29, 0.95) 55%, rgba(232, 63, 111, 0.08) 100%);
  cursor: pointer;
  user-select: none;
  transition: background-color 0.2s;
}

.status-header:hover {
  background: linear-gradient(90deg, rgba(212, 168, 83, 0.15) 0%, rgba(30, 27, 41, 0.95) 55%, rgba(232, 63, 111, 0.12) 100%);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.emblem {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-primary-soft);
  border: 1px solid var(--c-border-strong);
  color: var(--c-primary);
  font-size: 15px;
}

.header-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.meta-top {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.meta-time {
  font-size: 12px;
  font-weight: 600;
  color: var(--c-text);
}

.meta-zone {
  font-size: 10.5px;
  padding: 0 6px;
  border-radius: 999px;
  font-weight: 600;
}

.zone-low {
  background: rgba(154, 147, 166, 0.16);
  color: var(--c-text-muted);
}

.zone-mid {
  background: var(--c-secondary-soft);
  color: var(--c-secondary);
}

.zone-top {
  background: var(--c-primary-soft);
  color: var(--c-primary);
}

.meta-scene {
  font-size: 11.5px;
  color: var(--c-text-muted);
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.scene-icon {
  color: var(--c-accent);
  font-size: 10.5px;
  flex-shrink: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.currency-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.currency-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.currency-usd {
  background: var(--c-secondary-soft);
  color: var(--c-secondary);
  border: 1px solid rgba(45, 212, 191, 0.28);
}

.currency-pts {
  background: var(--c-primary-soft);
  color: var(--c-primary);
  border: 1px solid var(--c-border);
}

.toggle-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--c-border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--c-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 11px;
  transition: all 0.2s;
}

.toggle-btn:hover {
  border-color: var(--c-border);
  color: var(--c-primary);
}

.status-body {
  border-top: 1px solid var(--c-border-subtle);
  background: var(--c-bg);
}

.tab-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid var(--c-border-subtle);
  background: var(--c-surface);
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 9px 6px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--c-text-muted);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn:hover {
  color: var(--c-text);
  background: rgba(255, 255, 255, 0.03);
}

.tab-btn.active {
  color: var(--c-primary);
  border-bottom-color: var(--c-primary);
  font-weight: 600;
  background: rgba(212, 168, 83, 0.06);
}

.tab-count {
  font-size: 10px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--c-accent-soft);
  color: var(--c-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.tab-content {
  padding: 12px;
  max-height: 460px;
  overflow-y: auto;
}

@media (max-width: 480px) {
  .status-header {
    padding: 9px 10px;
  }

  .currency-group {
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
  }

  .currency-pill {
    font-size: 11px;
    padding: 1px 7px;
  }
}
</style>
