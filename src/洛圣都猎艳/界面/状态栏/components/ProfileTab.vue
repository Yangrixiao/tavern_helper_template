<template>
  <div class="profile-tab">
    <section class="section-block">
      <div class="section-header">
        <i class="fa-solid fa-id-badge"></i>
        <span>社会身份与猎场</span>
      </div>
      <div v-if="identities.length > 0" class="tag-cloud">
        <span v-for="(item, idx) in identities" :key="idx" class="identity-tag">
          <i class="fa-solid fa-crown"></i>
          {{ item }}
        </span>
      </div>
      <div v-else class="empty-hint">暂无特殊社会身份</div>
    </section>

    <section class="section-block">
      <div class="section-header">
        <i class="fa-solid fa-briefcase"></i>
        <span>已拥能力与道具</span>
        <span class="section-count">{{ itemEntries.length }}</span>
      </div>
      <div v-if="itemEntries.length > 0" class="item-grid">
        <article v-for="[name, detail] in itemEntries" :key="name" class="item-card">
          <div class="item-head">
            <span class="item-name">{{ name }}</span>
            <span class="category-badge" :data-cat="detail.分类">{{ detail.分类 }}</span>
          </div>
          <p class="item-desc">{{ detail.效果与状态 || '已生效' }}</p>
        </article>
      </div>
      <div v-else class="empty-hint">
        <i class="fa-regular fa-sparkles"></i>
        尚未兑换任何系统能力或道具，可前往「动态商城」查看
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  identities: Schema['主角']['社会身份与猎场'];
  items: Schema['主角']['已拥能力与道具'];
}>();

const itemEntries = computed(() => Object.entries(props.items));
</script>

<style scoped>
.profile-tab {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.section-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  color: var(--c-accent);
  letter-spacing: 0.04em;
}

.section-count {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--c-text-muted);
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.identity-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: var(--c-text);
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border);
}

.identity-tag i {
  font-size: 10px;
  color: var(--c-accent);
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 8px;
}

.item-card {
  padding: 10px 12px;
  border-radius: var(--radius-md);
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  display: flex;
  flex-direction: column;
  gap: 5px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.item-card:hover {
  border-color: var(--c-border);
  transform: translateY(-1px);
}

.item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.item-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--c-text);
}

.category-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  flex-shrink: 0;
  background: var(--c-primary-soft);
  color: #ff77a8;
  border: 1px solid rgba(225, 29, 100, 0.25);
}

.category-badge[data-cat='权柄'] {
  background: var(--c-accent-soft);
  color: var(--c-accent);
  border-color: rgba(217, 164, 65, 0.35);
}

.category-badge[data-cat='药品'] {
  background: var(--c-success-soft);
  color: var(--c-success);
  border-color: rgba(52, 211, 153, 0.3);
}

.category-badge[data-cat='知识'],
.category-badge[data-cat='情报'] {
  background: var(--c-info-soft);
  color: var(--c-info);
  border-color: rgba(96, 165, 250, 0.3);
}

.item-desc {
  font-size: 12px;
  color: var(--c-text-secondary);
  line-height: 1.45;
}

.empty-hint {
  padding: 16px 12px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.02);
  border: 1px dashed var(--c-border-subtle);
  color: var(--c-text-muted);
  font-size: 12px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
</style>
