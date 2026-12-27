<template>
  <div class="sb-stack">
    <!-- 频道成绩单 -->
    <section class="sb-card">
      <div class="sb-card-head">
        <span class="sb-card-title">
          <i class="fa-solid fa-chart-simple"></i>
          频道成绩单
        </span>
        <span class="badge tone-neutral">品牌等级 · {{ channel.品牌等级 }}</span>
      </div>

      <div class="kpis">
        <div class="kpi">
          <span class="kpi-label">粉丝数</span>
          <span class="kpi-value num">{{ formatInt(channel.粉丝数) }}</span>
        </div>
        <div class="kpi">
          <span class="kpi-label">订阅数</span>
          <span class="kpi-value num">{{ formatInt(channel.订阅数) }}</span>
        </div>
        <div class="kpi">
          <span class="kpi-label">累计收入</span>
          <span class="kpi-value num kpi-money">{{ formatMoney(channel.累计收入) }}</span>
        </div>
      </div>

      <div class="gauges">
        <div class="gauge">
          <div class="gauge-head">
            <span>行业名声</span>
            <span class="num">{{ channel.行业名声 }}</span>
          </div>
          <MeterBar :value="channel.行业名声" tone="primary" />
        </div>
        <div class="gauge">
          <div class="gauge-head">
            <span>当前热度</span>
            <span class="num">{{ channel.当前热度 }}</span>
          </div>
          <MeterBar :value="channel.当前热度" tone="accent" />
        </div>
      </div>

      <div class="mood">
        <span class="badge" :class="`tone-${moodTone(channel.粉丝情绪.总体情绪)}`">
          粉丝情绪 · {{ channel.粉丝情绪.总体情绪 }}
        </span>
        <span class="mood-quote">「{{ channel.粉丝情绪.最新热评 }}」</span>
      </div>

      <StageLadder :stage="channel.阶段" :fans="channel.粉丝数" />
    </section>

    <!-- 资金 -->
    <section class="sb-card">
      <div class="sb-card-head">
        <span class="sb-card-title">
          <i class="fa-solid fa-wallet"></i>
          资金
        </span>
        <span class="sb-card-meta">本月净额 {{ signedMoney(net) }}</span>
      </div>

      <div class="finance-top">
        <div class="cash">
          <span class="kpi-label">可用现金</span>
          <span class="cash-value num" :class="{ 'is-negative': finance.可用现金 < 0 }">
            {{ formatMoney(finance.可用现金) }}
          </span>
        </div>
        <div class="flows">
          <div class="flow">
            <span class="flow-label">本月收入</span>
            <span class="num flow-in">{{ formatMoney(finance.本月收入) }}</span>
          </div>
          <div class="flow">
            <span class="flow-label">本月支出</span>
            <span class="num flow-out">{{ formatMoney(finance.本月支出) }}</span>
          </div>
        </div>
      </div>

      <div class="econ-grid">
        <div>
          <div class="sb-subhead">
            待缴账单
            <span class="sb-faint">{{ bills.length }}</span>
          </div>
          <ul v-if="bills.length" class="bill-list">
            <li
              v-for="bill in bills"
              :key="bill.name"
              class="bill"
              :class="[
                `tone-${billTone(bill.状态)}`,
                { 'is-urgent': isUrgent(bill), 'is-paid': bill.状态 === '已缴' },
              ]"
            >
              <span class="bill-name">{{ bill.name }}</span>
              <span class="bill-due">
                {{ formatDate(bill.到期日) }}
                <template v-if="bill.状态 !== '已缴'"> · {{ dueLabel(bill.到期日, world.日期) }}</template>
              </span>
              <span class="badge bill-status">{{ bill.状态 }}</span>
              <span class="bill-amount num">{{ formatMoney(bill.金额) }}</span>
            </li>
          </ul>
          <p v-else class="mini-empty">没有待缴账单</p>
        </div>

        <div>
          <div class="sb-subhead">
            待结算
            <span class="sb-faint">{{ settlements.length }}</span>
          </div>
          <ul v-if="settlements.length" class="settle-list">
            <li v-for="item in settlements" :key="item.date" class="settle">
              <span class="settle-date num">{{ formatDate(item.date) }}</span>
              <span class="settle-amount num">{{ formatMoney(item.amount) }}</span>
            </li>
          </ul>
          <p v-else class="mini-empty">还没有在途结算</p>
          <p class="hint">Vesper 抽成 20% · 支付通道 5% · 创作者 75% · T+7 到账</p>
        </div>
      </div>
    </section>

    <!-- 通告板 -->
    <section class="sb-card">
      <div class="sb-card-head">
        <span class="sb-card-title">
          <i class="fa-solid fa-clipboard-list"></i>
          通告板
        </span>
        <span class="sb-card-meta">{{ appointments.length }} 条事务 · {{ events.length }} 个事件</span>
      </div>

      <div class="board">
        <div>
          <div class="sb-subhead">近期事务</div>
          <ul v-if="appointments.length" class="appt-list">
            <li
              v-for="item in appointments"
              :key="item.title"
              class="appt"
              :class="`tone-${appointmentTone(item.状态)}`"
            >
              <i :class="appointmentIcon(item.类型)" class="appt-icon"></i>
              <div class="appt-main">
                <div class="appt-title">
                  {{ item.title }}
                  <span class="badge">{{ item.状态 }}</span>
                </div>
                <div class="appt-meta">
                  <span>{{ item.类型 }}</span>
                  <span v-if="item.相关人">· {{ item.相关人 }}</span>
                  <span v-if="item.时间">· {{ item.时间 }}</span>
                  <span v-if="item.地点">· {{ item.地点 }}</span>
                </div>
              </div>
            </li>
          </ul>
          <p v-else class="mini-empty">日程空着。第一支作品还没有排期。</p>
        </div>

        <div>
          <div class="sb-subhead">已触发事件</div>
          <ul v-if="events.length" class="event-list">
            <li
              v-for="item in events"
              :key="item.title"
              class="event"
              :class="`tone-${eventTone(item.状态)}`"
            >
              <div class="event-title">
                {{ item.title }}
                <span class="badge">{{ item.状态 }}</span>
              </div>
              <p class="event-result">{{ item.结果 }}</p>
            </li>
          </ul>
          <p v-else class="mini-empty">还没有触发事件。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';
import {
  appointmentIcon,
  appointmentTone,
  billTone,
  daysUntil,
  dueLabel,
  eventTone,
  formatDate,
  formatInt,
  formatMoney,
  moodTone,
  signedMoney,
} from '../format';
import MeterBar from './MeterBar.vue';
import StageLadder from './StageLadder.vue';
import { useDataStore } from '../store';

const store = useDataStore();

const world = computed(() => store.data.世界);
const channel = computed(() => store.data.频道);
const finance = computed(() => store.data.财务);

const BILL_STATUS_ORDER: Record<Schema['财务']['待缴账单'][string]['状态'], number> = {
  逾期: 0,
  待缴: 1,
  已缴: 2,
};

const bills = computed(() =>
  Object.entries(store.data.财务.待缴账单)
    .map(([name, bill]) => ({ name, ...bill }))
    .sort(
      (a, b) =>
        BILL_STATUS_ORDER[a.状态] - BILL_STATUS_ORDER[b.状态] || a.到期日.localeCompare(b.到期日),
    ),
);

const settlements = computed(() =>
  Object.entries(store.data.财务.待结算)
    .map(([date, amount]) => ({ date, amount }))
    .sort((a, b) => a.date.localeCompare(b.date)),
);

const appointments = computed(() =>
  Object.entries(store.data.世界.近期事务).map(([title, item]) => ({ title, ...item })),
);

const events = computed(() =>
  Object.entries(store.data.世界.已触发事件).map(([title, item]) => ({ title, ...item })),
);

const net = computed(() => store.data.财务.本月收入 - store.data.财务.本月支出);

function isUrgent(bill: Schema['财务']['待缴账单'][string]): boolean {
  if (bill.状态 === '已缴') return false;
  const days = daysUntil(bill.到期日, world.value.日期);
  return days !== null && days <= 3;
}
</script>

<style scoped>
.kpis {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.kpi {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.kpi-label {
  color: var(--c-text-faint);
  font-size: 10.5px;
  letter-spacing: 0.04em;
}

.kpi-value {
  overflow: hidden;
  color: var(--c-text-strong);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.kpi-money {
  color: var(--c-money);
}

.gauges {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 16px;
  margin-top: 12px;
}

.gauge-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 5px;
  color: var(--c-text-muted);
  font-size: 10.5px;
}

.gauge-head .num {
  color: var(--c-text);
  font-size: 11px;
}

.mood {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-top: 11px;
}

.mood-quote {
  color: var(--c-text-muted);
  font-size: 11px;
  line-height: 1.6;
}

.finance-top {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 8px 22px;
  margin-bottom: 12px;
}

.cash {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.cash-value {
  color: var(--c-money);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.25;
}

.cash-value.is-negative {
  color: var(--c-danger);
}

.flows {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin-left: auto;
}

.flow {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.flow-label {
  color: var(--c-text-faint);
  font-size: 10px;
}

.flow-in {
  color: var(--c-success);
  font-size: 12.5px;
}

.flow-out {
  color: var(--c-warning);
  font-size: 12.5px;
}

.econ-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 10px 16px;
}

.bill-list,
.settle-list,
.appt-list,
.event-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.bill {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px 7px;
  padding: 5px 8px;
  border: 1px solid var(--c-border);
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.02);
  font-size: 11px;
}

.bill-name {
  color: var(--c-text);
  font-weight: 500;
}

.bill-due {
  color: var(--c-text-muted);
  font-size: 10px;
}

.bill-status {
  margin-left: 2px;
}

.bill-amount {
  margin-left: auto;
  color: var(--c-text);
  font-size: 12px;
}

.bill.is-paid {
  opacity: 0.62;
}

.bill.is-urgent .badge {
  animation: bill-breathe 2.2s ease-in-out infinite;
}

@keyframes bill-breathe {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(255, 138, 76, 0);
  }
  50% {
    box-shadow: 0 0 0 3px var(--tone-soft);
  }
}

.settle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  border: 1px solid rgba(240, 196, 108, 0.2);
  border-radius: 7px;
  background: rgba(240, 196, 108, 0.05);
  font-size: 11px;
}

.settle-date {
  color: var(--c-text-muted);
  font-size: 10.5px;
}

.settle-amount {
  color: var(--c-money);
  font-size: 12px;
}

.hint {
  margin-top: 7px;
  color: var(--c-text-faint);
  font-size: 10px;
  line-height: 1.55;
}

.mini-empty {
  padding: 10px 2px;
  color: var(--c-text-faint);
  font-size: 11px;
  line-height: 1.6;
}

.board {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
}

.appt {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 6px 8px;
  border: 1px solid var(--c-border);
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.02);
}

.appt-icon {
  margin-top: 2px;
  color: var(--tone, var(--c-primary));
  font-size: 11px;
}

.appt-main {
  min-width: 0;
}

.appt-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
  color: var(--c-text);
  font-size: 11.5px;
  font-weight: 500;
}

.appt-meta {
  margin-top: 1px;
  color: var(--c-text-muted);
  font-size: 10.5px;
  line-height: 1.5;
}

.event {
  padding: 6px 8px;
  border: 1px solid var(--c-border);
  border-left: 2px solid var(--tone, var(--c-border-strong));
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.02);
}

.event-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
  color: var(--c-text);
  font-size: 11.5px;
  font-weight: 500;
}

.event-result {
  margin-top: 1px;
  color: var(--c-text-muted);
  font-size: 10.5px;
  line-height: 1.55;
}

@media (max-width: 620px) {
  .econ-grid,
  .board {
    grid-template-columns: 1fr;
  }

  .kpi-value {
    font-size: 15px;
  }

  .cash-value {
    font-size: 19px;
  }
}

@media (max-width: 380px) {
  .gauges {
    grid-template-columns: 1fr;
  }
}
</style>
