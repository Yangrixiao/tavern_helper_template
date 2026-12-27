<template>
  <section class="console" :class="{ 'is-open': expanded }" aria-label="VESPER 创作者后台状态栏">
    <div class="perf" aria-hidden="true"></div>

    <div v-if="!store.ready" class="notice" role="status">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <div class="notice-body">
        <p class="notice-title">变量尚未初始化 · 当前显示的是开局数据</p>
        <p class="notice-desc">
          请确认已导入角色卡内嵌世界书，再到 酒馆助手 → MVU 点击「重新读取初始变量」。数据就绪后本提示会自动消失。
        </p>
      </div>
    </div>

    <StatusHeader
      :world="store.data.世界"
      :channel="store.data.频道"
      :finance="store.data.财务"
      :expanded="expanded"
      @toggle="toggle"
    />

    <Transition name="reveal">
      <div v-show="expanded" class="body">
        <nav class="tabbar" role="tablist" aria-label="状态栏分区">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="tab"
            :class="{ 'is-active': activeTab === tab.id }"
            :aria-selected="activeTab === tab.id"
            @click="activeTab = tab.id"
          >
            <i :class="tab.icon"></i>
            <span>{{ tab.label }}</span>
            <span v-if="tab.count !== null" class="tab-count num">{{ tab.count }}</span>
          </button>
        </nav>

        <div class="panes">
          <div v-show="activeTab === 'overview'" class="pane">
            <OverviewPanel />
          </div>
          <div v-show="activeTab === 'works'" class="pane">
            <WorksPanel />
          </div>
          <div v-show="activeTab === 'people'" class="pane">
            <PeoplePanel />
          </div>
          <div v-show="activeTab === 'backstage'" class="pane">
            <BackstagePanel />
          </div>
        </div>

        <footer class="foot">
          <span class="foot-word">VESPER</span>
          <span class="foot-sep">/</span>
          <span>创作者后台</span>
          <span class="foot-tail">数值随本楼层 MVU 变量同步</span>
        </footer>
      </div>
    </Transition>
  </section>
</template>

<script setup lang="ts">
import BackstagePanel from './components/BackstagePanel.vue';
import OverviewPanel from './components/OverviewPanel.vue';
import PeoplePanel from './components/PeoplePanel.vue';
import StatusHeader from './components/StatusHeader.vue';
import WorksPanel from './components/WorksPanel.vue';
import { useDataStore } from './store';

type TabId = 'overview' | 'works' | 'people' | 'backstage';

const store = useDataStore();

const expanded = useLocalStorage<boolean>('vesper-console:expanded', false);
const activeTab = useLocalStorage<TabId>('vesper-console:tab', 'overview');

const tabs = computed<{ id: TabId; label: string; icon: string; count: number | null }[]>(() => [
  { id: 'overview', label: '总览', icon: 'fa-solid fa-gauge-high', count: null },
  {
    id: 'works',
    label: '作品',
    icon: 'fa-solid fa-clapperboard',
    count: Object.keys(store.data.频道.作品档案).length,
  },
  {
    id: 'people',
    label: '人物',
    icon: 'fa-solid fa-user-group',
    count: Object.keys(store.data.角色).length + Object.keys(store.data.临时角色).length,
  },
  { id: 'backstage', label: '后台', icon: 'fa-solid fa-screwdriver-wrench', count: null },
]);

function toggle() {
  expanded.value = !expanded.value;
}
</script>

<style scoped>
.console {
  width: 100%;
  max-width: 760px;
  margin: 4px auto;
  overflow: hidden;
  border: 1px solid var(--c-border);
  border-radius: 14px;
  background:
    radial-gradient(120% 90% at 100% 0%, rgba(232, 162, 63, 0.07), transparent 46%),
    linear-gradient(180deg, #13131a 0%, #0e0e14 100%);
  box-shadow:
    0 10px 30px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
  color: var(--c-text);
  transition: border-color 0.25s ease;
}

.console.is-open {
  border-color: rgba(232, 162, 63, 0.22);
}

.perf {
  height: 7px;
  border-bottom: 1px solid var(--c-border);
  background-image: radial-gradient(circle, rgba(232, 162, 63, 0.34) 1.2px, transparent 1.5px);
  background-position: 5px center;
  background-size: 13px 7px;
  background-repeat: repeat-x;
}

.notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 13px;
  border-bottom: 1px solid rgba(255, 138, 76, 0.28);
  background: rgba(255, 138, 76, 0.08);
}

.notice > i {
  margin-top: 2px;
  color: var(--c-warning);
  font-size: 11px;
}

.notice-body {
  min-width: 0;
}

.notice-title {
  color: var(--c-warning);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.notice-desc {
  margin-top: 1px;
  color: var(--c-text-muted);
  font-size: 10px;
  line-height: 1.55;
}

.tabbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--c-border);
}

.tab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  padding: 6px 12px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--c-text-muted);
  font-size: 11.5px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    background 0.2s ease,
    border-color 0.2s ease;
}

.tab:hover {
  background: rgba(255, 255, 255, 0.04);
  color: var(--c-text);
}

.tab.is-active {
  border-color: rgba(232, 162, 63, 0.34);
  background: var(--c-primary-soft);
  color: var(--c-primary);
  font-weight: 600;
}

.tab > i {
  font-size: 10.5px;
}

.tab-count {
  padding: 0 5px;
  border-radius: 99px;
  background: rgba(0, 0, 0, 0.28);
  font-size: 9.5px;
  font-weight: 400;
  line-height: 1.55;
}

.panes {
  padding: 10px;
}

.foot {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 0 12px 9px;
  color: var(--c-text-faint);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.foot-word {
  color: var(--c-text-muted);
  font-weight: 600;
  letter-spacing: 0.16em;
}

.foot-sep {
  opacity: 0.5;
}

.foot-tail {
  margin-left: auto;
  letter-spacing: 0.02em;
  opacity: 0.8;
}

.reveal-enter-active,
.reveal-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.reveal-enter-from,
.reveal-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 480px) {
  .tabbar {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding: 6px 6px;
    gap: 2px;
  }

  .tab {
    flex-direction: column;
    gap: 2px;
    padding: 5px 2px;
    font-size: 10px;
  }

  .tab-count {
    line-height: 1.3;
  }

  .panes {
    padding: 8px;
  }

  .foot-tail {
    display: none;
  }
}
</style>
