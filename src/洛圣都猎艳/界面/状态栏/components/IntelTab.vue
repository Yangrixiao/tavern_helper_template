<template>
  <div>
    <div class="info-box">
      <div class="info-box-title">
        <span>LSU-Anon 全校掉马风险监控</span>
        <span :style="{ color: `var(--c-${riskInfo.cls})` }">{{ riskInfo.text }}</span>
      </div>
      <div class="bar-row">
        <span class="bar-label">暴露指数</span>
        <div class="bar-track">
          <div class="bar-fill" :class="riskInfo.cls" :style="{ width: `${intel.掉马风险}%` }"></div>
        </div>
        <span class="bar-num">{{ intel.掉马风险 }}%</span>
      </div>
    </div>

    <div class="info-box">
      <div class="info-box-title">
        <span><i class="fa-solid fa-envelope-open-text"></i> LustFans 线上粉丝自荐</span>
        <span>{{ intel.线上自荐.length }} 条</span>
      </div>
      <ul v-if="intel.线上自荐.length" class="feed-list">
        <li v-for="(item, idx) in intel.线上自荐" :key="idx" class="feed-item">{{ item }}</li>
      </ul>
      <div v-else class="empty-hint">暂无待处理的线上粉丝自荐</div>
    </div>

    <div class="info-box">
      <div class="info-box-title">
        <span><i class="fa-solid fa-file-invoice-dollar"></i> DebtWire 负债挖掘暗线</span>
        <span>{{ intel.负债线索.length }} 条</span>
      </div>
      <ul v-if="intel.负债线索.length" class="feed-list">
        <li v-for="(item, idx) in intel.负债线索" :key="idx" class="feed-item is-debt">{{ item }}</li>
      </ul>
      <div v-else class="empty-hint">暂无新的负债目标线索</div>
    </div>

    <div class="info-box">
      <div class="info-box-title">
        <span><i class="fa-solid fa-fire"></i> LSU-Anon 校园匿名八卦</span>
        <span>{{ intel.校园八卦.length }} 条</span>
      </div>
      <ul v-if="intel.校园八卦.length" class="feed-list">
        <li v-for="(item, idx) in intel.校园八卦" :key="idx" class="feed-item is-gossip">{{ item }}</li>
      </ul>
      <div v-else class="empty-hint">匿名板暂无热点讨论</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { riskLevelInfo } from '../format';
import { useDataStore } from '../store';

const store = useDataStore();
const intel = computed(() => store.data.情报网);
const riskInfo = computed(() => riskLevelInfo(intel.value.掉马风险));
</script>
