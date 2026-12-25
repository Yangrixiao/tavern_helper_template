<template>
  <div class="overview-panel">
    <!-- 阶层跃迁进度 -->
    <div class="card stage-card">
      <div class="card-head">
        <span class="card-title">
          <i class="fa-solid fa-yin-yang icon-primary"></i>
          合欢宗境界 · {{ stageInfo.label }}
        </span>
        <span class="stage-pts">
          <strong>{{ points.toLocaleString() }}</strong>
          <span v-if="stageInfo.nextThreshold" class="muted"> / {{ stageInfo.nextThreshold.toLocaleString() }} 点</span>
          <span v-else class="muted"> 点 (已登顶)</span>
        </span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" :style="{ width: `${stageInfo.percent}%` }"></div>
      </div>
      <div class="stage-milestones">
        <span :class="{ active: points < 500 }">草根起步 (&lt;500)</span>
        <span :class="{ active: points >= 500 && points < 3000 }">阶层跃迁 (500+)</span>
        <span :class="{ active: points >= 3000 }">纵横洛圣都 (3000+)</span>
      </div>
    </div>

    <!-- 身份与猎场 -->
    <div class="card info-card">
      <div class="info-row">
        <span class="info-label">
          <i class="fa-solid fa-id-badge icon-primary"></i>
          身份与猎场
        </span>
        <span class="info-value">{{ protagonist.身份与猎场 || '暂无' }}</span>
      </div>
      <div class="divider"></div>
      <div class="info-row">
        <span class="info-label">
          <i class="fa-solid fa-location-dot icon-accent"></i>
          当前位置
        </span>
        <span class="info-value">
          <span class="zone-pill" :class="zoneClass">{{ world.当前区域 }}</span>
          <span class="scene-text">{{ world.当前场景 }}</span>
        </span>
      </div>
      <div class="divider"></div>
      <div class="info-row">
        <span class="info-label">
          <i class="fa-regular fa-clock icon-secondary"></i>
          洛圣都时间
        </span>
        <span class="info-value">{{ world.日期 }} · {{ world.时间段 }}</span>
      </div>
    </div>

    <!-- 快捷统计 -->
    <div class="stats-grid">
      <button type="button" class="stat-tile" @click="$emit('switchTab', 'quests')">
        <i class="fa-solid fa-crosshairs stat-icon icon-accent"></i>
        <div class="stat-num">{{ questCount }}</div>
        <div class="stat-label">进行中任务</div>
      </button>
      <button type="button" class="stat-tile" @click="$emit('switchTab', 'inventory')">
        <i class="fa-solid fa-gem stat-icon icon-primary"></i>
        <div class="stat-num">{{ itemCount }}</div>
        <div class="stat-label">能力与物品</div>
      </button>
      <button type="button" class="stat-tile" @click="$emit('switchTab', 'characters')">
        <i class="fa-solid fa-venus stat-icon icon-tier"></i>
        <div class="stat-num">{{ characterCount }}</div>
        <div class="stat-label">红颜档案</div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  world: Schema['世界'];
  protagonist: Schema['主角'];
  questCount: number;
  itemCount: number;
  characterCount: number;
}>();

defineEmits<{
  switchTab: [tab: 'quests' | 'inventory' | 'characters'];
}>();

const points = computed(() => props.protagonist.合欢点 ?? 0);

const stageInfo = computed(() => {
  const p = points.value;
  if (p < 500) {
    return {
      label: '草根起步',
      nextThreshold: 500,
      percent: Math.min(100, Math.round((p / 500) * 100)),
    };
  }
  if (p < 3000) {
    return {
      label: '阶层跃迁',
      nextThreshold: 3000,
      percent: Math.min(100, Math.round(((p - 500) / 2500) * 100)),
    };
  }
  return {
    label: '纵横洛圣都',
    nextThreshold: null,
    percent: 100,
  };
});

const zoneClass = computed(() => {
  switch (props.world.当前区域) {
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
.overview-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  border-radius: 10px;
  padding: 12px 14px;
}

.stage-card {
  border-color: var(--c-border);
  background: linear-gradient(135deg, rgba(212, 168, 83, 0.08), rgba(232, 63, 111, 0.05));
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.card-title {
  font-weight: 600;
  color: var(--c-text);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.stage-pts {
  font-size: 12px;
  color: var(--c-primary);
}

.muted {
  color: var(--c-text-muted);
}

.progress-track {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
  margin-bottom: 6px;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--c-primary), var(--c-accent));
  transition: width 0.35s ease;
}

.stage-milestones {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--c-text-dim);
}

.stage-milestones .active {
  color: var(--c-primary);
  font-weight: 600;
}

.info-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.info-label {
  flex-shrink: 0;
  color: var(--c-text-muted);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.info-value {
  text-align: right;
  color: var(--c-text);
  font-size: 12.5px;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
}

.divider {
  height: 1px;
  background: var(--c-border-subtle);
}

.zone-pill {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
  font-weight: 600;
}

.zone-low {
  background: rgba(154, 147, 166, 0.16);
  color: var(--c-text-muted);
  border: 1px solid rgba(154, 147, 166, 0.3);
}

.zone-mid {
  background: var(--c-secondary-soft);
  color: var(--c-secondary);
  border: 1px solid rgba(45, 212, 191, 0.32);
}

.zone-top {
  background: var(--c-primary-soft);
  color: var(--c-primary);
  border: 1px solid var(--c-border-strong);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.stat-tile {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  border-radius: 10px;
  padding: 10px 8px;
  text-align: center;
  cursor: pointer;
  color: inherit;
  font: inherit;
  transition:
    border-color 0.2s,
    background-color 0.2s,
    transform 0.15s;
}

.stat-tile:hover {
  border-color: var(--c-border);
  background: var(--c-surface-hover);
  transform: translateY(-1px);
}

.stat-icon {
  font-size: 15px;
  margin-bottom: 4px;
}

.stat-num {
  font-size: 18px;
  font-weight: 700;
  color: var(--c-text);
  line-height: 1.2;
}

.stat-label {
  font-size: 11px;
  color: var(--c-text-muted);
  margin-top: 2px;
}

.icon-primary {
  color: var(--c-primary);
}

.icon-accent {
  color: var(--c-accent);
}

.icon-secondary {
  color: var(--c-secondary);
}

.icon-tier {
  color: var(--c-tier-high);
}
</style>
