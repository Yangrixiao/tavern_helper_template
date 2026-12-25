<template>
  <header class="header-bar" :class="{ expanded }" @click="$emit('toggle')">
    <div class="header-left">
      <div class="emblem" title="合欢法眼">
        <i class="fa-solid fa-eye"></i>
      </div>
      <div class="world-meta">
        <div class="title-row">
          <span class="system-title">合欢法眼</span>
          <span class="time-text">
            <i class="fa-regular fa-clock"></i>
            {{ time }}
          </span>
        </div>
        <div class="location-text">
          <i class="fa-solid fa-location-dot"></i>
          <span>{{ location }}</span>
        </div>
      </div>
    </div>

    <div class="header-right">
      <div class="currency-group">
        <div class="currency-pill currency-usd" title="美金">
          <i class="fa-solid fa-dollar-sign"></i>
          <span class="currency-val">{{ formattedUsd }}</span>
        </div>
        <div class="currency-pill currency-points" title="合欢点">
          <i class="fa-solid fa-fire-flame-curved"></i>
          <span class="currency-val">{{ formattedPoints }}</span>
          <span class="currency-unit">点</span>
        </div>
      </div>

      <button class="toggle-btn" type="button" :aria-expanded="expanded" aria-label="展开或收起状态栏">
        <span v-if="badgeCount > 0 && !expanded" class="mini-badge">{{ badgeCount }}</span>
        <i class="fa-solid fa-chevron-down chevron" :class="{ rotated: expanded }"></i>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
const props = defineProps<{
  time: string;
  location: string;
  usd: number;
  points: number;
  expanded: boolean;
  badgeCount: number;
}>();

defineEmits<{
  toggle: [];
}>();

const formattedUsd = computed(() => props.usd.toLocaleString('zh-CN'));
const formattedPoints = computed(() => props.points.toLocaleString('zh-CN'));
</script>

<style scoped>
.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 14px;
  cursor: pointer;
  user-select: none;
  background: linear-gradient(135deg, rgba(225, 29, 100, 0.1) 0%, rgba(21, 19, 29, 0.96) 45%, rgba(217, 164, 65, 0.08) 100%);
  border-bottom: 1px solid transparent;
  transition: background 0.25s ease, border-color 0.25s ease;
}

.header-bar:hover {
  background: linear-gradient(135deg, rgba(225, 29, 100, 0.15) 0%, rgba(30, 26, 42, 0.98) 48%, rgba(217, 164, 65, 0.13) 100%);
}

.header-bar.expanded {
  border-bottom-color: var(--c-border);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.emblem {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 30% 30%, var(--c-primary), #6c0d35);
  border: 1px solid var(--c-accent);
  color: #fff5f8;
  font-size: 14px;
  box-shadow: 0 0 12px var(--c-primary-glow);
}

.world-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.system-title {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--c-accent);
  text-shadow: 0 0 8px var(--c-accent-glow);
}

.time-text {
  font-size: 11px;
  color: var(--c-text-muted);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-mono);
}

.location-text {
  font-size: 12px;
  color: var(--c-text-secondary);
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.location-text i {
  color: var(--c-primary);
  font-size: 11px;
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
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font-mono);
  border: 1px solid var(--c-border-subtle);
}

.currency-usd {
  background: var(--c-success-soft);
  color: var(--c-success);
  border-color: rgba(52, 211, 153, 0.28);
}

.currency-points {
  background: var(--c-primary-soft);
  color: #ff6b9e;
  border-color: rgba(225, 29, 100, 0.35);
}

.currency-unit {
  font-size: 10px;
  font-family: var(--font-sans);
  opacity: 0.85;
}

.toggle-btn {
  position: relative;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--c-border);
  background: var(--c-surface-elevated);
  color: var(--c-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.toggle-btn:hover {
  border-color: var(--c-border-strong);
}

.mini-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--c-primary);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.chevron {
  font-size: 11px;
  transition: transform 0.25s ease;
}

.chevron.rotated {
  transform: rotate(180deg);
}

@media (max-width: 560px) {
  .header-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .header-right {
    justify-content: space-between;
  }
}
</style>
