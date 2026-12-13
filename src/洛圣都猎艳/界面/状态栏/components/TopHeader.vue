<template>
  <div class="topbar" @click="$emit('toggle')">
    <div class="topbar-left">
      <span class="mode-pill" :class="pillClass">
        <span v-if="isLive || isShooting" class="pulse-dot"></span>
        <i v-else class="fa-solid fa-video"></i>
        <span>{{ modeLabel }}</span>
      </span>
      <div class="meta-line">
        <span>{{ store.data.世界.日期 }} {{ store.data.世界.时间 }}</span>
        <span class="meta-sep">|</span>
        <span class="meta-loc">{{ store.data.世界.当前地点 }}</span>
      </div>
    </div>

    <div class="topbar-right">
      <span class="stat-chip accent">
        <i class="fa-solid fa-dollar-sign"></i>
        {{ fmtMoney(store.data.博主账号.现金余额).slice(1) }}
      </span>
      <span class="stat-chip">
        <i class="fa-solid fa-users"></i>
        {{ fmtCount(store.data.博主账号.粉丝数) }}
      </span>
      <span class="stat-chip" :class="riskInfo.cls">
        <i class="fa-solid fa-shield-halved"></i>
        掉马 {{ store.data.情报网.掉马风险 }}%
      </span>
      <span class="stat-chip primary">
        <i class="fa-solid fa-heart"></i>
        {{ rosterCount }}
      </span>
      <span class="chevron" :class="{ open: isOpen }">
        <i class="fa-solid fa-chevron-down"></i>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { fmtCount, fmtMoney, riskLevelInfo } from '../format';
import { useDataStore } from '../store';

defineProps<{ isOpen: boolean }>();
defineEmits<{ (e: 'toggle'): void }>();

const store = useDataStore();

const isLive = computed(
  () => store.data.博主账号.直播间状态.是否开播 || store.data.世界.当前状态 === '直播中',
);
const isShooting = computed(() => !isLive.value && store.data.世界.当前状态 === '拍摄中');
const isNegotiate = computed(() => !isLive.value && !isShooting.value && store.data.世界.当前状态 === '谈判');

const pillClass = computed(() => ({
  'is-live': isLive.value,
  'is-shooting': isShooting.value,
  'is-negotiate': isNegotiate.value,
}));

const modeLabel = computed(() => {
  if (isLive.value) return 'LIVE 直播中';
  if (isShooting.value) return 'REC 拍摄中';
  if (isNegotiate.value) return '谈判中';
  return '日常';
});

const riskInfo = computed(() => riskLevelInfo(store.data.情报网.掉马风险));
const rosterCount = computed(() => Object.keys(store.data.女伴花名册 || {}).length);
</script>

<style scoped>
.topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 10px 14px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.03), transparent);
  cursor: pointer;
  user-select: none;
}

.topbar:hover {
  background: rgba(255, 255, 255, 0.035);
}

.topbar-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.mode-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.4px;
  background: var(--c-surface-soft);
  color: var(--c-text);
  border: 1px solid var(--c-border-strong);
}

.mode-pill.is-negotiate {
  background: var(--c-accent-soft);
  color: var(--c-accent);
  border-color: rgba(245, 176, 65, 0.4);
}

.mode-pill.is-shooting {
  background: var(--c-danger-soft);
  color: var(--c-danger);
  border-color: rgba(239, 68, 68, 0.45);
}

.mode-pill.is-live {
  background: var(--c-primary-soft);
  color: var(--c-primary);
  border-color: rgba(225, 48, 108, 0.5);
}

.meta-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--c-text-muted);
}

.meta-loc {
  color: var(--c-text);
  font-weight: 600;
}

.meta-sep {
  opacity: 0.35;
}

.topbar-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.stat-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--c-text);
}

.stat-chip.accent {
  color: var(--c-accent);
}
.stat-chip.primary {
  color: var(--c-primary);
}
.stat-chip.safe {
  color: var(--c-safe);
}
.stat-chip.danger {
  color: var(--c-danger);
  background: var(--c-danger-soft);
  border-color: rgba(239, 68, 68, 0.4);
}

.chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  color: var(--c-text-muted);
  transition: transform 0.2s ease, background 0.2s ease;
}

.chevron.open {
  transform: rotate(180deg);
  background: var(--c-surface-soft);
  color: var(--c-text);
}
</style>
