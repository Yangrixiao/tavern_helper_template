<template>
  <article class="ls-target-card rounded-xl overflow-hidden transition-all duration-200">
    <!-- 卡片头部：评级 + 姓名 + 反差徽标 + 展开箭头 -->
    <div
      class="flex items-center justify-between gap-2 px-3 py-2.5 cursor-pointer select-none"
      @click="open = !open"
    >
      <div class="flex items-center gap-2 min-w-0">
        <span class="ls-tier-badge" :class="`ls-tier-${target.评级.toLowerCase()}`">
          {{ target.评级 }}
        </span>
        <span class="font-semibold text-sm truncate">{{ name }}</span>
        <span v-if="contrastTag" class="ls-contrast-tag text-[10px] px-1.5 py-0.5 rounded-full">
          {{ contrastTag }}
        </span>
      </div>

      <div class="flex items-center gap-2 shrink-0 text-[11px]">
        <span class="ls-mini-val ls-affection-text">
          <i class="fa-solid fa-heart mr-0.5"></i>{{ target.好感度 }}
        </span>
        <span class="ls-mini-val ls-corruption-text">
          <i class="fa-solid fa-droplet mr-0.5"></i>{{ target.堕落值 }}
        </span>
        <i
          class="fa-solid fa-chevron-down text-[10px] opacity-60 transition-transform duration-200"
          :class="{ 'rotate-180': open }"
        ></i>
      </div>
    </div>

    <!-- 双轨进度条（始终在卡片内可见） -->
    <div class="px-3 pb-2.5 grid grid-cols-2 gap-2.5">
      <div>
        <div class="flex justify-between text-[10px] mb-1">
          <span class="ls-muted">好感度</span>
          <span class="ls-affection-text font-medium">{{ target.好感度 }}%</span>
        </div>
        <div class="ls-bar-track">
          <div class="ls-bar-fill ls-bar-affection" :style="{ width: `${target.好感度}%` }"></div>
        </div>
      </div>

      <div>
        <div class="flex justify-between text-[10px] mb-1">
          <span class="ls-muted">堕落值</span>
          <span class="ls-corruption-text font-medium">{{ target.堕落值 }}%</span>
        </div>
        <div class="ls-bar-track">
          <div class="ls-bar-fill ls-bar-corruption" :style="{ width: `${target.堕落值}%` }"></div>
        </div>
      </div>
    </div>

    <!-- 展开详情区 -->
    <div v-show="open" class="ls-card-detail px-3 py-2.5 space-y-2 text-xs">
      <div class="ls-detail-row">
        <span class="ls-detail-label"><i class="fa-regular fa-id-card mr-1"></i>外貌与身份</span>
        <p class="ls-detail-val">{{ target.外貌与身份 }}</p>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <div class="ls-tag-box">
          <span class="ls-detail-label"><i class="fa-solid fa-gem mr-1"></i>名器</span>
          <span class="ls-detail-val">{{ target.名器 }}</span>
        </div>
        <div class="ls-tag-box">
          <span class="ls-detail-label"><i class="fa-solid fa-ring mr-1"></i>穿孔</span>
          <span class="ls-detail-val">{{ target.穿孔 }}</span>
        </div>
        <div class="ls-tag-box">
          <span class="ls-detail-label"><i class="fa-solid fa-fire mr-1"></i>性经验</span>
          <span class="ls-detail-val">{{ target.性经验 }}</span>
        </div>
        <div class="ls-tag-box">
          <span class="ls-detail-label"><i class="fa-solid fa-crosshairs mr-1"></i>弱点</span>
          <span class="ls-detail-val">{{ target.弱点 }}</span>
        </div>
      </div>

      <div class="ls-task-box rounded-lg px-2.5 py-2">
        <div class="ls-detail-label ls-gold-text mb-0.5">
          <i class="fa-solid fa-scroll mr-1"></i>当前任务
        </div>
        <p class="ls-detail-val">{{ target.当前任务 }}</p>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

type TargetInfo = Schema['已接触女性'][string];

const props = defineProps<{
  name: string;
  target: TargetInfo;
  defaultOpen?: boolean;
}>();

const open = ref(Boolean(props.defaultOpen));

const contrastTag = computed(() => {
  const { 好感度: aff, 堕落值: cor } = props.target;
  if (cor >= 60 && aff <= 30) return '口嫌体正直';
  if (cor >= 80 && aff >= 80) return '身心臣服';
  if (cor >= 70) return '肉体沉沦';
  if (aff >= 75) return '倾心依赖';
  return '';
});
</script>

<style scoped>
.ls-target-card {
  background: var(--c-bg-surface);
  border: 1px solid var(--c-border-subtle);
}

.ls-target-card:hover {
  border-color: var(--c-border);
}

.ls-tier-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 800;
  flex-shrink: 0;
}

.ls-tier-s {
  background: rgba(245, 196, 81, 0.2);
  color: var(--c-tier-s);
  border: 1px solid rgba(245, 196, 81, 0.55);
  box-shadow: 0 0 8px rgba(245, 196, 81, 0.25);
}

.ls-tier-a {
  background: rgba(224, 64, 251, 0.18);
  color: var(--c-tier-a);
  border: 1px solid rgba(224, 64, 251, 0.5);
}

.ls-tier-b {
  background: rgba(56, 189, 248, 0.16);
  color: var(--c-tier-b);
  border: 1px solid rgba(56, 189, 248, 0.45);
}

.ls-tier-c {
  background: rgba(148, 163, 184, 0.16);
  color: var(--c-tier-c);
  border: 1px solid rgba(148, 163, 184, 0.4);
}

.ls-contrast-tag {
  background: linear-gradient(90deg, rgba(255, 92, 138, 0.2), rgba(168, 85, 247, 0.25));
  color: var(--c-text-main);
  border: 1px solid rgba(224, 64, 251, 0.35);
}

.ls-muted {
  color: var(--c-text-muted);
}

.ls-affection-text {
  color: var(--c-affection);
}

.ls-corruption-text {
  color: var(--c-corruption);
}

.ls-mini-val {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.ls-bar-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.ls-bar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.35s ease;
}

.ls-bar-affection {
  background: linear-gradient(90deg, #ff7aa2, var(--c-affection));
}

.ls-bar-corruption {
  background: linear-gradient(90deg, #c084fc, var(--c-corruption));
}

.ls-card-detail {
  background: rgba(11, 8, 18, 0.55);
  border-top: 1px solid var(--c-border-subtle);
}

.ls-detail-label {
  display: block;
  font-size: 10px;
  color: var(--c-text-muted);
  margin-bottom: 2px;
}

.ls-detail-val {
  margin: 0;
  color: var(--c-text-main);
  line-height: 1.45;
  word-break: break-word;
}

.ls-tag-box {
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border-subtle);
  border-radius: 8px;
  padding: 6px 8px;
}

.ls-task-box {
  background: rgba(245, 196, 81, 0.08);
  border: 1px solid rgba(245, 196, 81, 0.26);
}
</style>
