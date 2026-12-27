<template>
  <div class="sb-stack">
    <template v-if="works.length">
      <div class="summary">
        <div class="sum">
          <span class="sum-label">作品</span>
          <span class="sum-value num">{{ works.length }}</span>
        </div>
        <div class="sum">
          <span class="sum-label">总播放</span>
          <span class="sum-value num">{{ compactCount(totalPlays) }}</span>
        </div>
        <div class="sum">
          <span class="sum-label">作品收入</span>
          <span class="sum-value num sum-money">{{ formatMoney(totalIncome) }}</span>
        </div>
      </div>

      <article v-for="work in works" :key="work.name" class="sb-card work">
        <header class="work-head">
          <div class="work-title-wrap">
            <h3 class="work-title">{{ work.name }}</h3>
            <span class="badge work-heat" :class="`tone-${heatTone(work.热度等级)}`">
              <i class="fa-solid fa-fire"></i>
              {{ work.热度等级 }}
            </span>
          </div>
          <span class="work-date num">{{ formatDate(work.发布日期) }}</span>
        </header>

        <div class="work-tags">
          <span class="tag">{{ work.规格 }}</span>
          <span class="tag">{{ work.发布方式 }}</span>
          <span class="tag">{{ work.制作等级 }}</span>
        </div>

        <div class="work-cast">
          <i class="fa-solid fa-users"></i>
          <span v-for="person in work.参演者" :key="person" class="cast-chip">{{ person }}</span>
          <span v-if="!work.参演者.length" class="sb-faint">暂无参演者</span>
        </div>

        <dl class="work-stats">
          <div class="stat">
            <dt>播放量</dt>
            <dd class="num">{{ formatInt(work.播放量) }}</dd>
          </div>
          <div class="stat">
            <dt>首日播放</dt>
            <dd class="num">{{ formatInt(work.首日播放) }}</dd>
          </div>
          <div class="stat">
            <dt>点赞</dt>
            <dd class="num">{{ formatInt(work.点赞数) }}</dd>
          </div>
          <div class="stat">
            <dt>评论</dt>
            <dd class="num">{{ formatInt(work.评论数) }}</dd>
          </div>
          <div class="stat">
            <dt>收入</dt>
            <dd class="num stat-money">{{ formatMoney(work.收入) }}</dd>
          </div>
        </dl>

        <div class="work-settle">
          <span class="work-settle-label">结算 {{ work.已结算天数 }} / 8 天</span>
          <span class="settle-cells" :aria-label="`已结算 ${work.已结算天数} / 8 天`">
            <span
              v-for="day in 8"
              :key="day"
              class="settle-cell"
              :class="{ filled: day <= work.已结算天数 }"
            ></span>
          </span>
        </div>
      </article>
    </template>

    <div v-else class="sb-empty">
      <i class="fa-solid fa-clapperboard"></i>
      <p class="sb-empty-title">空架子</p>
      <p class="sb-empty-desc">还没有作品。第一支作品发出去，这里才会亮起第一格。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { compactCount, formatDate, formatInt, formatMoney, heatTone } from '../format';
import { useDataStore } from '../store';

const store = useDataStore();

const works = computed(() =>
  Object.entries(store.data.频道.作品档案)
    .map(([name, work]) => ({ name, ...work }))
    .sort((a, b) => b.发布日期.localeCompare(a.发布日期)),
);

const totalPlays = computed(() => works.value.reduce((sum, work) => sum + work.播放量, 0));
const totalIncome = computed(() => works.value.reduce((sum, work) => sum + work.收入, 0));
</script>

<style scoped>
.summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.sum {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 8px 10px;
  border: 1px solid var(--c-border);
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.02);
}

.sum-label {
  color: var(--c-text-faint);
  font-size: 10px;
  letter-spacing: 0.05em;
}

.sum-value {
  overflow: hidden;
  color: var(--c-text-strong);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sum-money {
  color: var(--c-money);
}

.work {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.work-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.work-title-wrap {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px 8px;
  min-width: 0;
}

.work-title {
  color: var(--c-text-strong);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.4;
}

.work-heat i {
  font-size: 9px;
}

.work-date {
  flex-shrink: 0;
  color: var(--c-text-faint);
  font-size: 10.5px;
  line-height: 1.9;
}

.work-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.work-cast {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
  color: var(--c-text-muted);
  font-size: 11px;
}

.work-cast > i {
  font-size: 10px;
  opacity: 0.75;
}

.cast-chip {
  padding: 0 6px;
  border-radius: 4px;
  background: rgba(255, 93, 115, 0.1);
  color: var(--c-accent);
  font-size: 10.5px;
  line-height: 1.75;
}

.work-stats {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  padding: 8px 0;
  border-top: 1px solid var(--c-border);
  border-bottom: 1px solid var(--c-border);
}

.stat {
  min-width: 0;
}

.stat dt {
  color: var(--c-text-faint);
  font-size: 9.5px;
  letter-spacing: 0.03em;
}

.stat dd {
  overflow: hidden;
  color: var(--c-text);
  font-size: 12.5px;
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stat-money {
  color: var(--c-money) !important;
}

.work-settle {
  display: flex;
  align-items: center;
  gap: 10px;
}

.work-settle-label {
  color: var(--c-text-muted);
  font-size: 10px;
  white-space: nowrap;
}

.settle-cells {
  display: flex;
  flex: 1;
  gap: 2px;
}

.settle-cell {
  flex: 1;
  height: 6px;
  border: 1px solid var(--c-border-strong);
  border-radius: 2px;
  background: transparent;
}

.settle-cell.filled {
  border-color: var(--c-primary);
  background: var(--c-primary);
  box-shadow: 0 0 8px -3px var(--c-primary);
}

@media (max-width: 560px) {
  .work-stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .sum-value {
    font-size: 14px;
  }
}
</style>
