<template>
  <div class="shop-tab">
    <section v-if="exclusiveEntries.length > 0" class="shop-section">
      <div class="section-header is-exclusive">
        <i class="fa-solid fa-gem"></i>
        <span>任务专属货位</span>
        <span class="section-sub">限时特供</span>
      </div>
      <div class="shop-grid">
        <article
          v-for="[name, item] in exclusiveEntries"
          :key="name"
          class="shop-card exclusive-card"
          :class="{ affordable: currentPoints >= item.合欢点价格 }"
        >
          <div class="shop-head">
            <span class="shop-name">{{ name }}</span>
            <span class="cat-tag">{{ item.分类 }}</span>
          </div>
          <p class="shop-desc">{{ item.效果简介 }}</p>
          <div class="shop-foot">
            <span class="price-pill">
              <i class="fa-solid fa-fire-flame-curved"></i>
              {{ item.合欢点价格 }} 合欢点
            </span>
            <span class="afford-label" :class="{ ok: currentPoints >= item.合欢点价格 }">
              {{ currentPoints >= item.合欢点价格 ? '可兑换' : '合欢点不足' }}
            </span>
          </div>
        </article>
      </div>
    </section>

    <section class="shop-section">
      <div class="section-header">
        <i class="fa-solid fa-store"></i>
        <span>常规货位</span>
        <span class="section-sub">合欢点兑换</span>
      </div>
      <div v-if="regularEntries.length > 0" class="shop-grid">
        <article
          v-for="[name, item] in regularEntries"
          :key="name"
          class="shop-card"
          :class="{ affordable: currentPoints >= item.合欢点价格 }"
        >
          <div class="shop-head">
            <span class="shop-name">{{ name }}</span>
            <span class="cat-tag">{{ item.分类 }}</span>
          </div>
          <p class="shop-desc">{{ item.效果简介 }}</p>
          <div class="shop-foot">
            <span class="price-pill">
              <i class="fa-solid fa-fire-flame-curved"></i>
              {{ item.合欢点价格 }} 合欢点
            </span>
            <span class="afford-label" :class="{ ok: currentPoints >= item.合欢点价格 }">
              {{ currentPoints >= item.合欢点价格 ? '可兑换' : '合欢点不足' }}
            </span>
          </div>
        </article>
      </div>
      <div v-else class="empty-hint">常规货位暂无在售商品</div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  shop: Schema['商城'];
  currentPoints: number;
}>();

const exclusiveEntries = computed(() => Object.entries(props.shop.任务专属货位 ?? {}));
const regularEntries = computed(() => Object.entries(props.shop.常规货位 ?? {}));
</script>

<style scoped>
.shop-tab {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.shop-section {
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
  color: var(--c-text-secondary);
}

.section-header.is-exclusive {
  color: var(--c-accent);
}

.section-sub {
  margin-left: auto;
  font-size: 11px;
  font-weight: 500;
  color: var(--c-text-muted);
}

.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 9px;
}

.shop-card {
  padding: 11px 12px;
  border-radius: var(--radius-md);
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  display: flex;
  flex-direction: column;
  gap: 7px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.shop-card.affordable {
  border-color: rgba(225, 29, 100, 0.35);
}

.exclusive-card {
  background: linear-gradient(155deg, rgba(217, 164, 65, 0.12), var(--c-surface-elevated) 60%);
  border-color: var(--c-border-strong);
}

.shop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.shop-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--c-text);
}

.cat-tag {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.07);
  color: var(--c-text-secondary);
  flex-shrink: 0;
}

.shop-desc {
  font-size: 12px;
  color: var(--c-text-secondary);
  line-height: 1.45;
  flex: 1;
}

.shop-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-top: 6px;
  border-top: 1px dashed var(--c-border-subtle);
}

.price-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 700;
  font-family: var(--font-mono);
  color: #ff6b9e;
}

.afford-label {
  font-size: 11px;
  color: var(--c-text-muted);
}

.afford-label.ok {
  color: var(--c-success);
  font-weight: 600;
}

.empty-hint {
  padding: 16px 12px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.02);
  border: 1px dashed var(--c-border-subtle);
  color: var(--c-text-muted);
  font-size: 12px;
  text-align: center;
}
</style>
