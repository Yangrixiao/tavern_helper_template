<template>
  <div>
    <div v-if="entries.length === 0" class="empty-tip">
      花名册暂空，待寻芳降妖后逐一录册。
    </div>

    <div v-else class="roster-grid">
      <div v-for="[name, info] in entries" :key="name" class="woman-card">
        <div class="woman-head">
          <span class="woman-name">{{ name }}</span>
          <span class="woman-yin">累计阴气 +{{ info.累计贡献阴气 }}</span>
        </div>

        <div class="woman-line">
          <strong>身份：</strong>{{ info.身份与原形 }}
        </div>
        <div class="woman-line">
          <strong>体态：</strong>{{ info.年龄与体态 }}
        </div>
        <div class="woman-line">
          <strong>沉沦：</strong>{{ info.关系与沉沦度 }}
        </div>

        <div class="holes-row">
          <div class="hole-seal" :class="info.前穴首破 ? 'broken' : 'unbroken'">
            <span class="hole-name">前穴骚逼</span>
            <span class="hole-state">{{ info.前穴首破 ? '已破' : '未破 ×3' }}</span>
          </div>
          <div class="hole-seal" :class="info.后庭首破 ? 'broken' : 'unbroken'">
            <span class="hole-name">后庭菊穴</span>
            <span class="hole-state">{{ info.后庭首破 ? '已破' : '未破 ×2.5' }}</span>
          </div>
          <div class="hole-seal" :class="info.口喉首破 ? 'broken' : 'unbroken'">
            <span class="hole-name">口喉深喉</span>
            <span class="hole-state">{{ info.口喉首破 ? '已破' : '未破 ×2' }}</span>
          </div>
        </div>

        <div class="woman-note">{{ info.状态备注 }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

const entries = computed(() => Object.entries(store.data.采阴花名册.录册女子 || {}));
</script>

<style scoped>
.roster-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 10px;
}

.woman-card {
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.woman-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px dashed rgba(212, 162, 89, 0.22);
  padding-bottom: 6px;
}

.woman-name {
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 700;
  color: var(--c-primary);
  letter-spacing: 0.5px;
}

.woman-yin {
  font-size: 11.5px;
  color: var(--c-accent-bright);
  background: var(--c-accent-soft);
  border: 1px solid rgba(201, 56, 68, 0.4);
  padding: 1px 7px;
  border-radius: 999px;
  white-space: nowrap;
}

.woman-line {
  font-size: 12px;
  color: var(--c-text-muted);
}

.woman-line strong {
  color: var(--c-text-primary);
  font-weight: 500;
}

.holes-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: 2px;
}

.hole-seal {
  border-radius: 6px;
  padding: 5px 4px;
  text-align: center;
  font-size: 11px;
  display: flex;
  flex-direction: column;
  gap: 1px;
  border: 1px solid transparent;
}

.hole-seal.unbroken {
  background: var(--c-accent-soft);
  border-color: var(--c-accent-border);
  color: #ffe0e4;
}

.hole-seal.unbroken .hole-state {
  color: var(--c-accent-bright);
  font-weight: 700;
}

.hole-seal.broken {
  background: var(--c-success-soft);
  border-color: var(--c-success-border);
  color: #cfe8d6;
}

.hole-seal.broken .hole-state {
  color: var(--c-success);
  font-weight: 600;
}

.woman-note {
  font-size: 11.5px;
  color: var(--c-text-secondary);
  background: rgba(0, 0, 0, 0.24);
  border-left: 2px solid var(--c-accent);
  padding: 5px 8px;
  border-radius: 0 5px 5px 0;
}

.empty-tip {
  text-align: center;
  padding: 16px 8px;
  color: var(--c-text-muted);
  font-size: 12px;
  border: 1px dashed var(--c-border);
  border-radius: 7px;
}
</style>
