<template>
  <div>
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">可用现金</div>
        <div class="kpi-value accent">{{ fmtMoney(acc.现金余额) }}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">LustFans 粉丝</div>
        <div class="kpi-value">{{ fmtCount(acc.粉丝数) }}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">VIP 订阅</div>
        <div class="kpi-value primary">{{ fmtCount(acc.VIP订阅数) }}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">掉马风险</div>
        <div class="kpi-value" :class="riskInfo.cls">{{ risk }}%</div>
      </div>
    </div>

    <div class="info-box">
      <div class="info-box-title">
        <span>频道口碑与定位</span>
        <span>LustFans 创作者后台</span>
      </div>
      <div class="info-box-text">{{ acc.频道口碑 }}</div>
    </div>

    <div class="info-box">
      <div class="info-box-title">
        <span>实时直播间</span>
        <span :style="live.是否开播 ? 'color:var(--c-primary)' : ''">
          {{ live.是否开播 ? 'LIVE 开播中' : '未开播' }}
        </span>
      </div>
      <div class="info-box-text">
        在线人数 <strong>{{ fmtCount(live.在线人数) }}</strong> · 本场打赏
        <strong class="tip-money">{{ fmtMoney(live.本场打赏) }}</strong>
        <div class="order-line">
          榜一点单：<span class="order-text">{{ live.当前点单 }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { fmtCount, fmtMoney, riskLevelInfo } from '../format';
import { useDataStore } from '../store';

const store = useDataStore();
const acc = computed(() => store.data.博主账号);
const live = computed(() => store.data.博主账号.直播间状态);
const risk = computed(() => store.data.情报网.掉马风险);
const riskInfo = computed(() => riskLevelInfo(risk.value));
</script>

<style scoped>
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 10px;
}

@media (max-width: 560px) {
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.kpi-card {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border);
  border-radius: 9px;
  padding: 9px 11px;
}

.kpi-label {
  font-size: 11px;
  color: var(--c-text-muted);
  margin-bottom: 2px;
}

.kpi-value {
  font-size: 16px;
  font-weight: 700;
  color: var(--c-text);
}

.kpi-value.accent {
  color: var(--c-accent);
}
.kpi-value.primary {
  color: var(--c-primary);
}
.kpi-value.danger {
  color: var(--c-danger);
}
.kpi-value.safe {
  color: var(--c-safe);
}

.tip-money {
  color: var(--c-accent);
}

.order-line {
  margin-top: 4px;
  color: var(--c-text-muted);
}

.order-text {
  color: var(--c-text);
}
</style>
