<template>
  <header
    class="ls-header flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 cursor-pointer select-none"
    @click="emit('toggle')"
  >
    <!-- 左侧：品牌标识 + 时空坐标 -->
    <div class="flex flex-wrap items-center gap-2 min-w-0">
      <div class="flex items-center gap-1.5">
        <span class="ls-brand-icon flex items-center justify-center w-6 h-6 rounded-md text-xs">
          <i class="fa-solid fa-wand-sparkles"></i>
        </span>
        <span class="text-xs font-bold tracking-wider ls-glow-text">合欢系统</span>
      </div>

      <span class="ls-chip text-[11px]">
        <i class="fa-regular fa-clock text-[10px] mr-1 opacity-80"></i>
        {{ world.日期时间 }}
      </span>

      <span class="ls-chip ls-chip-region text-[11px]">
        <i class="fa-solid fa-location-dot text-[10px] mr-1"></i>
        {{ world.当前区域 }}
      </span>
    </div>

    <!-- 右侧：核心数值 + 小魅状态 + 折叠指示 -->
    <div class="flex flex-wrap items-center gap-2">
      <div class="ls-stat-pill ls-stat-money" title="金钱">
        <i class="fa-solid fa-dollar-sign text-[10px]"></i>
        <span>{{ formatNumber(protagonist.金钱) }}</span>
      </div>

      <div class="ls-stat-pill ls-stat-points" title="合欢点">
        <i class="fa-solid fa-fire-flame-curved text-[10px]"></i>
        <span>{{ formatNumber(protagonist.合欢点) }}</span>
      </div>

      <div
        class="ls-stat-pill ls-stat-xiaomei"
        :class="{ 'ls-entity-active ls-stat-xiaomei-solid': xiaomei.当前形态 === '实体化' }"
        :title="`小魅：${xiaomei.当前形态} (${xiaomei.实体化进度}%)`"
      >
        <i
          :class="xiaomei.当前形态 === '实体化' ? 'fa-solid fa-crown' : 'fa-solid fa-ghost'"
          class="text-[10px]"
        ></i>
        <span>{{ xiaomei.当前形态 }}</span>
        <span class="opacity-80">{{ xiaomei.实体化进度 }}%</span>
      </div>

      <button
        type="button"
        class="ls-toggle-btn flex items-center justify-center w-6 h-6 rounded-md transition-transform duration-200"
        :aria-label="expanded ? '收起状态栏' : '展开状态栏'"
      >
        <i
          class="fa-solid fa-chevron-down text-[11px] transition-transform duration-200"
          :class="{ 'rotate-180': expanded }"
        ></i>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

defineProps<{
  world: Schema['世界'];
  protagonist: Schema['主角'];
  xiaomei: Schema['小魅'];
  expanded: boolean;
}>();

const emit = defineEmits<{
  toggle: [];
}>();

function formatNumber(n: number): string {
  return n.toLocaleString('zh-CN');
}
</script>

<style scoped>
.ls-header {
  background: linear-gradient(90deg, rgba(33, 21, 52, 0.88), rgba(20, 14, 34, 0.92));
  border-bottom: 1px solid var(--c-border-subtle);
  transition: background 0.2s ease;
}

.ls-header:hover {
  background: linear-gradient(90deg, rgba(42, 26, 66, 0.92), rgba(25, 17, 42, 0.95));
}

.ls-brand-icon {
  background: var(--c-primary-soft);
  color: var(--c-primary);
  border: 1px solid var(--c-border);
}

.ls-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--c-border-subtle);
  color: var(--c-text-muted);
}

.ls-chip-region {
  color: var(--c-text-main);
  background: rgba(224, 64, 251, 0.1);
  border-color: rgba(224, 64, 251, 0.26);
}

.ls-stat-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.ls-stat-money {
  background: var(--c-accent-gold-soft);
  color: var(--c-accent-gold);
  border: 1px solid rgba(245, 196, 81, 0.32);
}

.ls-stat-points {
  background: var(--c-affection-soft);
  color: var(--c-affection);
  border: 1px solid rgba(255, 92, 138, 0.32);
}

.ls-stat-xiaomei {
  background: var(--c-primary-soft);
  color: var(--c-primary);
  border: 1px solid rgba(224, 64, 251, 0.32);
}

.ls-stat-xiaomei-solid {
  background: linear-gradient(90deg, rgba(224, 64, 251, 0.24), rgba(245, 196, 81, 0.22));
  color: var(--c-accent-gold);
  border-color: rgba(245, 196, 81, 0.5);
}

.ls-toggle-btn {
  background: rgba(255, 255, 255, 0.06);
  color: var(--c-text-muted);
  border: 1px solid var(--c-border-subtle);
}

.ls-toggle-btn:hover {
  color: var(--c-text-main);
  border-color: var(--c-border);
}
</style>
