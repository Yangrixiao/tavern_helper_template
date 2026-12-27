<template>
  <header class="head" @click="emit('toggle')">
    <div class="head-row head-top">
      <div class="brand">
        <span class="brand-mark" aria-hidden="true">V</span>
        <span class="brand-word">VESPER</span>
        <span class="brand-sub">创作后台</span>
      </div>

      <div class="channel">
        <span class="channel-name">{{ channel.名称 }}</span>
        <span class="badge" :class="`tone-${stageTone(channel.阶段)}`">{{ channel.阶段 }}</span>
      </div>

      <button
        type="button"
        class="toggle"
        :aria-expanded="expanded"
        :aria-label="expanded ? '收起状态栏' : '展开状态栏'"
        @click.stop="emit('toggle')"
      >
        <span class="toggle-text">{{ expanded ? '收起' : '展开' }}</span>
        <i class="fa-solid fa-chevron-down" :class="{ open: expanded }"></i>
      </button>
    </div>

    <div class="head-row head-bottom">
      <ul class="meta">
        <li class="meta-item">
          <i class="fa-regular fa-calendar"></i>
          {{ dateText }}
        </li>
        <li class="meta-item">
          <i class="fa-regular fa-clock"></i>
          {{ world.时段 }}
        </li>
        <li class="meta-item">
          <i :class="weatherIcon(world.天气)"></i>
          {{ world.天气 }}
        </li>
        <li class="meta-item meta-place" :title="world.当前地点">
          <i class="fa-solid fa-location-dot"></i>
          {{ world.当前地点 }}
        </li>
      </ul>

      <ul class="vitals">
        <li
          class="vital"
          :title="`今日行动点 ${world.今日行动点} / 4`"
          :aria-label="`今日行动点 ${world.今日行动点} / 4`"
        >
          <span class="vital-label">行动点</span>
          <span class="ap-dots" aria-hidden="true">
            <i v-for="slot in 4" :key="slot" class="ap-dot" :class="{ filled: slot <= world.今日行动点 }"></i>
          </span>
        </li>
        <li class="vital" title="粉丝数">
          <i class="fa-solid fa-users"></i>
          <span class="vital-label">粉丝</span>
          <span class="num">{{ compactCount(channel.粉丝数) }}</span>
        </li>
        <li class="vital vital-money" title="可用现金">
          <i class="fa-solid fa-dollar-sign"></i>
          <span class="num">{{ formatMoney(finance.可用现金) }}</span>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';
import { compactCount, formatDate, formatMoney, stageTone, weatherIcon } from '../format';

const props = defineProps<{
  world: Schema['世界'];
  channel: Schema['频道'];
  finance: Schema['财务'];
  expanded: boolean;
}>();

const emit = defineEmits<{ toggle: [] }>();

const dateText = computed(() => `${formatDate(props.world.日期)} · 周${props.world.星期}`);
</script>

<style scoped>
.head {
  padding: 12px 15px 11px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.028), transparent);
  border-bottom: 1px solid var(--c-border);
  cursor: pointer;
  user-select: none;
}

.head-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
}

.head-bottom {
  margin-top: 9px;
  row-gap: 6px;
}

.brand {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}

.brand-mark {
  align-self: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: linear-gradient(135deg, var(--c-primary), var(--c-accent));
  color: #140d07;
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  box-shadow: 0 0 16px -4px var(--c-primary);
}

.brand-word {
  color: var(--c-text-strong);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
}

.brand-sub {
  padding-left: 6px;
  border-left: 1px solid var(--c-border);
  color: var(--c-text-faint);
  font-size: 9px;
  letter-spacing: 0.14em;
}

.channel {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.channel-name {
  max-width: 190px;
  overflow: hidden;
  color: var(--c-text);
  font-size: 13px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: auto;
  padding: 3px 9px 3px 10px;
  border: 1px solid var(--c-border);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--c-text-muted);
  font-size: 10.5px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease;
}

.toggle:hover {
  border-color: var(--c-primary);
  background: var(--c-primary-soft);
  color: var(--c-primary);
}

.toggle i {
  font-size: 9px;
  transition: transform 0.28s cubic-bezier(0.22, 0.61, 0.36, 1);
}

.toggle i.open {
  transform: rotate(180deg);
}

.meta {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  gap: 3px 12px;
  min-width: 0;
  color: var(--c-text-muted);
  font-size: 11px;
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.meta-item i {
  font-size: 10px;
  opacity: 0.75;
}

.meta-place {
  display: inline-block;
  max-width: 260px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: top;
}

.meta-place i {
  margin-right: 4px;
}

.vitals {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.vital {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border: 1px solid var(--c-border);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.025);
  color: var(--c-text-muted);
  font-size: 11px;
  line-height: 1.6;
  white-space: nowrap;
}

.vital > i:not(.ap-dot) {
  font-size: 10px;
}

.vital-label {
  font-size: 10px;
}

.vital-money {
  border-color: rgba(240, 196, 108, 0.25);
  background: rgba(240, 196, 108, 0.07);
  color: var(--c-money);
}

.ap-dots {
  display: inline-flex;
  gap: 2px;
}

.ap-dot {
  display: block;
  width: 5px;
  height: 9px;
  border: 1px solid var(--c-border-strong);
  border-radius: 2px;
  background: transparent;
}

.ap-dot.filled {
  border-color: var(--c-primary);
  background: var(--c-primary);
  box-shadow: 0 0 8px -2px var(--c-primary);
}

@media (max-width: 520px) {
  .brand-sub {
    display: none;
  }

  .meta-place {
    max-width: 100%;
  }
}
</style>
