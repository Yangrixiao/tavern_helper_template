<template>
  <div class="sb-stack">
    <!-- 主角能力 -->
    <section class="sb-card">
      <div class="sb-card-head">
        <span class="sb-card-title">
          <i class="fa-solid fa-user"></i>
          主角能力
        </span>
        <span class="sb-card-meta">四项手艺 · 一项私功</span>
      </div>

      <div class="skills">
        <div v-for="skill in SKILL_ORDER" :key="skill" class="skill">
          <div class="skill-head">
            <span class="skill-name">
              <i :class="SKILL_ICONS[skill]"></i>
              {{ skill }}
            </span>
            <span class="num skill-value">{{ protagonist.技能[skill] }}</span>
          </div>
          <MeterBar :value="protagonist.技能[skill]" tone="primary" />
        </div>
      </div>

      <div class="skill-sex">
        <div class="skill-head">
          <span class="skill-name">
            <i class="fa-solid fa-heart-pulse"></i>
            性技巧
          </span>
          <span class="num skill-value">{{ protagonist.性技巧 }}</span>
        </div>
        <MeterBar :value="protagonist.性技巧" tone="accent" />
      </div>
    </section>

    <!-- 设备 -->
    <section class="sb-card">
      <div class="sb-card-head">
        <span class="sb-card-title">
          <i class="fa-solid fa-toolbox"></i>
          设备
        </span>
        <span class="sb-card-meta">{{ devices.length }} 件</span>
      </div>

      <div v-if="devices.length" class="device-grid">
        <article v-for="device in devices" :key="device.name" class="device">
          <div class="device-head">
            <span class="device-name">{{ device.name }}</span>
            <span class="badge" :class="`tone-${deviceTone(device.状态)}`">{{ device.状态 }}</span>
          </div>
          <p class="device-use">{{ device.用途 }}</p>
          <div class="device-condition">
            <span class="cond-label">成色</span>
            <MeterBar :value="device.成色" :tone="deviceTone(device.状态)" />
            <span class="num cond-num">{{ device.成色 }}</span>
          </div>
        </article>
      </div>
      <p v-else class="mini-empty">还没有设备。</p>
    </section>

    <!-- 同行竞品 -->
    <section class="sb-card">
      <div class="sb-card-head">
        <span class="sb-card-title">
          <i class="fa-solid fa-tower-broadcast"></i>
          同行竞品
        </span>
        <span class="sb-card-meta">{{ rivals.length }} 位 · 按威胁排序</span>
      </div>

      <div v-if="rivals.length" class="rival-list">
        <article
          v-for="rival in rivals"
          :key="rival.name"
          class="rival"
          :class="{ 'is-danger': rival.威胁等级 >= 4 }"
        >
          <div class="rival-head">
            <span class="rival-name">{{ rival.name }}</span>
            <span class="rival-fans num">{{ compactCount(rival.粉丝数) }} 粉</span>
            <span
              class="threat"
              :aria-label="`威胁等级 ${rival.威胁等级} / 5`"
              :title="`威胁等级 ${rival.威胁等级} / 5`"
            >
              <span
                v-for="level in 5"
                :key="level"
                class="threat-pip"
                :class="{ lit: level <= rival.威胁等级 }"
              ></span>
            </span>
          </div>
          <p class="rival-hit">
            <i class="fa-solid fa-fire"></i>
            {{ rival.最近爆款 }}
          </p>
          <p class="rival-note">{{ rival.备注 }}</p>
        </article>
      </div>
      <p v-else class="mini-empty">还没有同行竞品的数据。</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';
import { compactCount, deviceTone } from '../format';
import { useDataStore } from '../store';
import MeterBar from './MeterBar.vue';

type SkillName = keyof Schema['主角']['技能'];

const SKILL_ORDER: SkillName[] = ['拍摄', '剪辑', '表演', '商务'];
const SKILL_ICONS: Record<SkillName, string> = {
  拍摄: 'fa-solid fa-camera-retro',
  剪辑: 'fa-solid fa-scissors',
  表演: 'fa-solid fa-masks-theater',
  商务: 'fa-solid fa-handshake',
};

const store = useDataStore();

const protagonist = computed(() => store.data.主角);

const devices = computed(() => Object.entries(store.data.设备).map(([name, device]) => ({ name, ...device })));

const rivals = computed(() =>
  Object.entries(store.data.同行竞品)
    .map(([name, rival]) => ({ name, ...rival }))
    .sort((a, b) => b.威胁等级 - a.威胁等级 || b.粉丝数 - a.粉丝数),
);
</script>

<style scoped>
.skills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px 16px;
}

.skill-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 4px;
}

.skill-name {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--c-text-muted);
  font-size: 11px;
}

.skill-name i {
  color: var(--c-text-faint);
  font-size: 10px;
}

.skill-value {
  color: var(--c-text);
  font-size: 11.5px;
}

.skill-sex {
  margin-top: 11px;
  padding-top: 9px;
  border-top: 1px dashed var(--c-border);
}

.device-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
}

.device {
  padding: 8px 10px;
  border: 1px solid var(--c-border);
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.02);
}

.device-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.device-name {
  color: var(--c-text);
  font-size: 12px;
  font-weight: 600;
}

.device-use {
  margin-top: 1px;
  color: var(--c-text-muted);
  font-size: 10.5px;
  line-height: 1.55;
}

.device-condition {
  display: grid;
  grid-template-columns: auto minmax(24px, 1fr) auto;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
}

.cond-label {
  color: var(--c-text-faint);
  font-size: 9.5px;
}

.cond-num {
  color: var(--c-text-muted);
  font-size: 10px;
}

.rival-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rival {
  padding: 7px 9px;
  border: 1px solid var(--c-border);
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.02);
}

.rival.is-danger {
  border-color: rgba(255, 98, 87, 0.26);
  background: rgba(255, 98, 87, 0.04);
}

.rival-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
}

.rival-name {
  color: var(--c-text);
  font-size: 12px;
  font-weight: 600;
}

.rival-fans {
  color: var(--c-text-muted);
  font-size: 10.5px;
}

.threat {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
}

.threat-pip {
  display: block;
  width: 4px;
  height: 9px;
  border-radius: 1px;
  background: rgba(255, 255, 255, 0.1);
}

.threat-pip.lit {
  background: var(--c-warning);
}

.rival.is-danger .threat-pip.lit {
  background: var(--c-danger);
}

.rival-hit {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-top: 2px;
  color: var(--c-text-muted);
  font-size: 10.5px;
  line-height: 1.55;
}

.rival-hit i {
  flex-shrink: 0;
  color: var(--c-warning);
  font-size: 9px;
}

.rival-note {
  margin-top: 1px;
  color: var(--c-text-faint);
  font-size: 10.5px;
  line-height: 1.55;
}

.mini-empty {
  padding: 10px 2px;
  color: var(--c-text-faint);
  font-size: 11px;
  line-height: 1.6;
}

@media (max-width: 480px) {
  .skills {
    grid-template-columns: 1fr;
  }
}
</style>
