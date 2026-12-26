<template>
  <div class="space-y-3">
    <!-- 小魅状态卡片 -->
    <section
      class="ls-subcard rounded-xl p-3"
      :class="{ 'ls-entity-active': xiaomei.当前形态 === '实体化' }"
    >
      <div class="flex items-center justify-between gap-2 mb-2">
        <div class="flex items-center gap-2">
          <span class="ls-xiaomei-avatar flex items-center justify-center w-7 h-7 rounded-lg text-xs">
            <i :class="xiaomei.当前形态 === '实体化' ? 'fa-solid fa-crown' : 'fa-solid fa-ghost'"></i>
          </span>
          <div>
            <div class="text-xs font-bold">小魅（莉莉丝）</div>
            <div class="text-[10px]" style="color: var(--c-text-muted)">
              当前形态：<span :class="xiaomei.当前形态 === '实体化' ? 'ls-gold-text font-semibold' : ''">{{
                xiaomei.当前形态
              }}</span>
            </div>
          </div>
        </div>
        <span class="text-xs font-bold tabular-nums" style="color: var(--c-primary)">
          {{ xiaomei.实体化进度 }}%
        </span>
      </div>

      <div class="ls-progress-track">
        <div class="ls-progress-fill" :style="{ width: `${xiaomei.实体化进度}%` }"></div>
      </div>

      <p class="text-[11px] mt-2 mb-0" style="color: var(--c-text-muted)">
        {{
          xiaomei.当前形态 === '实体化'
            ? '实体化已解锁：小魅现可脱离虚影限制，与宿主展开实体亲密互动。'
            : '虚影伴随中：持续获取合欢点与攻略高评级目标，推进实体化进度。'
        }}
      </p>
    </section>

    <!-- 商城已兑换清单 -->
    <section class="ls-subcard rounded-xl p-3">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-bold">
          <i class="fa-solid fa-bag-shopping mr-1.5" style="color: var(--c-accent-gold)"></i>
          商城已兑换
        </span>
        <span class="text-[11px]" style="color: var(--c-text-muted)">
          共 {{ shopEntries.length }} 项
        </span>
      </div>

      <div v-if="shopEntries.length === 0" class="text-[11px] py-3 text-center" style="color: var(--c-text-muted)">
        尚未在合欢商城兑换任何情报、技能或物品
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div v-for="[itemName, item] in shopEntries" :key="itemName" class="ls-shop-item rounded-lg p-2.5">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="text-xs font-semibold truncate">{{ itemName }}</span>
            <span class="ls-shop-cat text-[10px] px-1.5 py-0.5 rounded shrink-0">{{ item.类别 }}</span>
          </div>
          <p class="text-[11px] m-0 leading-relaxed" style="color: var(--c-text-muted)">
            {{ item.效果 }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  xiaomei: Schema['小魅'];
  shop: Schema['主角']['商城已兑换'];
}>();

const shopEntries = computed(() => Object.entries(props.shop));
</script>

<style scoped>
.ls-subcard {
  background: var(--c-bg-surface);
  border: 1px solid var(--c-border-subtle);
}

.ls-xiaomei-avatar {
  background: var(--c-primary-soft);
  color: var(--c-primary);
  border: 1px solid var(--c-border);
}

.ls-progress-track {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.ls-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--c-primary), var(--c-accent-gold));
  transition: width 0.35s ease;
}

.ls-shop-item {
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border-subtle);
}

.ls-shop-cat {
  background: var(--c-accent-gold-soft);
  color: var(--c-accent-gold);
  border: 1px solid rgba(245, 196, 81, 0.3);
}
</style>
