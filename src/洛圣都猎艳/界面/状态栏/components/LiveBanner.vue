<template>
  <div class="live-banner">
    <div class="live-banner-metrics">
      <span class="live-tag"><span class="pulse-dot"></span> 直播间实况</span>
      <span>在线 {{ fmtCount(live.在线人数) }}</span>
      <span class="live-tip">打赏 {{ fmtMoney(live.本场打赏) }}</span>
    </div>
    <div class="live-order">榜一点单：{{ live.当前点单 }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { fmtCount, fmtMoney } from '../format';
import { useDataStore } from '../store';

const store = useDataStore();
const live = computed(() => store.data.博主账号.直播间状态);
</script>

<style scoped>
.live-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
  padding: 7px 14px;
  background: linear-gradient(90deg, rgba(225, 48, 108, 0.22), rgba(225, 48, 108, 0.06));
  border-top: 1px solid rgba(225, 48, 108, 0.3);
  font-size: 12px;
}

.live-banner-metrics {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}

.live-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--c-primary);
}

.live-tip {
  color: var(--c-accent);
}

.live-order {
  color: var(--c-accent);
  font-size: 11.5px;
}
</style>
