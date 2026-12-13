<template>
  <div v-if="entries.length" class="roster-list">
    <div v-for="[name, girl] in entries" :key="name" class="roster-card" :class="{ expanded: expandedMap[name] }">
      <div class="roster-head" @click="toggle(name)">
        <div class="roster-title-group">
          <span class="roster-name">{{ name }}</span>
          <span class="roster-id">{{ girl.身份与年龄 }}</span>
        </div>
        <span class="privacy-badge" :class="getPrivacyBadgeClass(girl.隐私协议)">
          <i class="fa-solid fa-shield-halved"></i>
          {{ girl.隐私协议 }}
        </span>
      </div>

      <div class="roster-bars">
        <div class="bar-row">
          <span class="bar-label">配合度</span>
          <div class="bar-track">
            <div class="bar-fill safe" :style="{ width: `${girl.配合度}%` }"></div>
          </div>
          <span class="bar-num">{{ girl.配合度 }}</span>
        </div>
        <div class="bar-row">
          <span class="bar-label">沉沦度</span>
          <div class="bar-track">
            <div class="bar-fill primary" :style="{ width: `${girl.沉沦度}%` }"></div>
          </div>
          <span class="bar-num">{{ girl.沉沦度 }}</span>
        </div>
      </div>

      <div v-if="expandedMap[name]" class="roster-detail">
        <div class="detail-row">
          <span class="detail-k">外形特征</span>
          <span class="detail-v">{{ girl.外形与特征 }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-k">苦主状态</span>
          <span class="detail-v">{{ girl.苦主状态 }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-k">开发记录</span>
          <span class="detail-v">{{ girl.开发记录 }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-k">个人掉马</span>
          <span class="detail-v" :style="{ color: `var(--c-${riskLevelInfo(girl.个人掉马风险).cls})` }">
            {{ girl.个人掉马风险 }}%（{{ riskLevelInfo(girl.个人掉马风险).text }}）
          </span>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="empty-hint">
    花名册目前为空：去校园踩点、联系 DebtWire 线索或发布 LustFans 硬件预热帖物色第一位拍摄搭档吧。
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import type { SchemaType } from '../../../schema';
import { getPrivacyBadgeClass, riskLevelInfo } from '../format';
import { useDataStore } from '../store';

type RosterItem = SchemaType['女伴花名册'][string];

const store = useDataStore();
const expandedMap = reactive<Record<string, boolean>>({});
const entries = computed<[string, RosterItem][]>(() =>
  Object.entries((store.data.女伴花名册 || {}) as Record<string, RosterItem>),
);

function toggle(name: string) {
  expandedMap[name] = !expandedMap[name];
}
</script>

<style scoped>
.roster-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.roster-card {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border);
  border-radius: 10px;
  overflow: hidden;
}

.roster-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 9px 11px;
  cursor: pointer;
}

.roster-head:hover {
  background: rgba(255, 255, 255, 0.03);
}

.roster-title-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}

.roster-name {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--c-text);
}

.roster-id {
  font-size: 11.5px;
  color: var(--c-text-muted);
}

.privacy-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 700;
  background: var(--c-safe-soft);
  color: var(--c-safe);
  border: 1px solid rgba(52, 211, 153, 0.35);
}

.privacy-badge.is-mask {
  background: var(--c-accent-soft);
  color: var(--c-accent);
  border-color: rgba(245, 176, 65, 0.35);
}

.privacy-badge.is-vip {
  background: var(--c-primary-soft);
  color: var(--c-primary);
  border-color: rgba(225, 48, 108, 0.4);
}

.privacy-badge.is-open {
  background: var(--c-danger-soft);
  color: var(--c-danger);
  border-color: rgba(239, 68, 68, 0.45);
}

.roster-bars {
  padding: 0 11px 9px;
}

.roster-detail {
  padding: 9px 11px 11px;
  border-top: 1px solid var(--c-border);
  background: rgba(0, 0, 0, 0.18);
  font-size: 12px;
}

.detail-row {
  display: flex;
  gap: 8px;
  margin-bottom: 5px;
}

.detail-row:last-child {
  margin-bottom: 0;
}

.detail-k {
  color: var(--c-text-muted);
  width: 64px;
  flex-shrink: 0;
}

.detail-v {
  color: var(--c-text);
  flex: 1;
  word-break: break-word;
}
</style>
