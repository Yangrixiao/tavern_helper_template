<template>
  <div class="people sb-stack">
    <div class="subtabs" role="tablist" aria-label="人物分类">
      <button
        type="button"
        role="tab"
        class="subtab"
        :class="{ active: sub === 'core' }"
        :aria-selected="sub === 'core'"
        @click="sub = 'core'"
      >
        <i class="fa-solid fa-user-group"></i>
        核心角色
        <span class="subcount num">{{ core.length }}</span>
      </button>
      <button
        type="button"
        role="tab"
        class="subtab"
        :class="{ active: sub === 'temp' }"
        :aria-selected="sub === 'temp'"
        @click="sub = 'temp'"
      >
        <i class="fa-solid fa-user-plus"></i>
        临时角色
        <span class="subcount num">{{ temp.length }}</span>
      </button>
      <button
        type="button"
        role="tab"
        class="subtab"
        :class="{ active: sub === 'coop' }"
        :aria-selected="sub === 'coop'"
        @click="sub = 'coop'"
      >
        <i class="fa-solid fa-handshake-angle"></i>
        合作对象
        <span class="subcount num">{{ partners.length }}</span>
      </button>
    </div>

    <!-- 核心角色 -->
    <div v-show="sub === 'core'">
      <p v-if="core.length" class="people-hint">
        <i class="fa-solid fa-arrow-down-wide-short"></i>
        按好感度排序 · 共 {{ core.length }} 位 · 点开看外貌、偏好与边界
      </p>
      <div v-if="core.length" class="person-list">
        <details v-for="person in core" :key="person.name" class="sb-card person">
          <summary class="person-summary">
            <div class="person-line">
              <span class="person-name">{{ person.name }}</span>
              <span class="temp-age num">{{ person.年龄 }} 岁</span>
              <span v-if="person.类型" class="badge tone-muted">{{ person.类型 }}</span>
              <span class="badge" :class="`tone-${relationTone(person.关系阶段)}`">{{ person.关系阶段 }}</span>
              <span class="person-flags">
                <span v-if="person.已合作" class="flag tone-success">
                  <i class="fa-solid fa-clapperboard"></i>已合作
                </span>
                <span v-if="person.已发生性关系" class="flag tone-accent">
                  <i class="fa-solid fa-heart"></i>已发生
                </span>
              </span>
              <i class="fa-solid fa-chevron-down caret" aria-hidden="true"></i>
            </div>

            <div class="person-submeta">
              <span v-if="person.身份" class="temp-role">{{ person.身份 }}</span>
              <span class="badge tone-info">性经验 · {{ experienceLabel(person.性经验档位) }}（{{ person.性经验档位 }}/7）</span>
            </div>

            <div class="person-meters">
              <div class="pm">
                <span class="pm-label">好感</span>
                <MeterBar :value="person.好感度" tone="accent" />
                <span class="pm-num num">{{ person.好感度 }}</span>
              </div>
              <div class="pm">
                <span class="pm-label">信任</span>
                <MeterBar :value="person.信任度" tone="trust" />
                <span class="pm-num num">{{ person.信任度 }}</span>
              </div>
              <div class="pm">
                <span class="pm-label">性开发</span>
                <MeterBar :value="person.性开发度" tone="info" />
                <span class="pm-num num">{{ person.性开发度 }}</span>
              </div>
            </div>

            <p class="person-recent">
              <i class="fa-regular fa-comment"></i>
              <span>{{ person.最近互动 }}</span>
            </p>
          </summary>

          <div class="person-detail">
            <div v-if="person.外貌" class="pd-row">
              <span class="pd-label pd-label-info">外貌</span>
              <p class="pd-text">{{ person.外貌 }}</p>
            </div>
            <div class="pd-row">
              <span class="pd-label pd-label-accent">偏好</span>
              <p class="pd-text">{{ person.偏好 }}</p>
            </div>
            <div class="pd-row">
              <span class="pd-label pd-label-warning">边界</span>
              <p class="pd-text">{{ person.边界 }}</p>
            </div>
          </div>
        </details>
      </div>
      <div v-else class="sb-empty">
        <i class="fa-solid fa-user-group"></i>
        <p class="sb-empty-title">还没有核心角色</p>
        <p class="sb-empty-desc">剧情中结识或点名生成的知名女性角色，会记录在这里。</p>
      </div>
    </div>

    <!-- 临时角色 -->
    <div v-show="sub === 'temp'">
      <p v-if="temp.length" class="people-hint">
        <i class="fa-solid fa-user-plus"></i>
        共 {{ temp.length }} 位 · 点开看外貌与备注
      </p>
      <div v-if="temp.length" class="person-list">
        <details v-for="person in temp" :key="person.name" class="sb-card person">
          <summary class="person-summary">
            <div class="person-line">
              <span class="person-name">{{ person.name }}</span>
              <span class="temp-age num">{{ person.年龄 }} 岁</span>
              <span class="badge" :class="`tone-${relationTone(person.关系阶段)}`">{{ person.关系阶段 }}</span>
              <span v-if="person.已合作" class="flag tone-success">
                <i class="fa-solid fa-clapperboard"></i>已合作
              </span>
              <i class="fa-solid fa-chevron-down caret" aria-hidden="true"></i>
            </div>
            <p class="temp-role">{{ person.身份 }}</p>
            <div class="temp-meta">
              <span class="badge tone-info">性经验 · {{ experienceLabel(person.性经验档位) }}（{{ person.性经验档位 }}/7）</span>
              <span class="temp-affection">好感 <b class="num">{{ person.好感度 }}</b></span>
            </div>
          </summary>
          <div class="person-detail">
            <div class="pd-row">
              <span class="pd-label">外貌</span>
              <p class="pd-text">{{ person.外貌 }}</p>
            </div>
            <div class="pd-row">
              <span class="pd-label">备注</span>
              <p class="pd-text">{{ person.备注 }}</p>
            </div>
          </div>
        </details>
      </div>
      <div v-else class="sb-empty">
        <i class="fa-solid fa-user-plus"></i>
        <p class="sb-empty-title">还没有临时角色</p>
        <p class="sb-empty-desc">后续在场景里遇上的人，会记录在这里。</p>
      </div>
    </div>

    <!-- 合作对象 -->
    <div v-show="sub === 'coop'">
      <div v-if="partners.length" class="coop-grid">
        <article v-for="person in partners" :key="person.name" class="sb-card coop">
          <div class="coop-head">
            <span class="person-name">{{ person.name }}</span>
            <span class="badge tone-money">已合作 {{ person.已合作次数 }} 次</span>
          </div>
          <p class="coop-relation">{{ person.当前关系 }}</p>
          <dl class="coop-fields">
            <div>
              <dt>解锁方式</dt>
              <dd>{{ person.解锁方式 }}</dd>
            </div>
            <div>
              <dt>可约方向</dt>
              <dd>{{ person.可约方向 }}</dd>
            </div>
          </dl>
        </article>
      </div>
      <div v-else class="sb-empty">
        <i class="fa-solid fa-handshake-angle"></i>
        <p class="sb-empty-title">还没有解锁合作对象</p>
        <p class="sb-empty-desc">认识的人里，能谈拍摄的会出现在这里。</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { experienceLabel, relationTone } from '../format';
import { useDataStore } from '../store';
import MeterBar from './MeterBar.vue';

type SubTab = 'core' | 'temp' | 'coop';

const store = useDataStore();
const sub = useLocalStorage<SubTab>('vesper-console:people-sub', 'core');

const core = computed(() =>
  Object.entries(store.data.角色)
    .map(([name, person]) => ({ name, ...person }))
    .sort((a, b) => b.好感度 - a.好感度 || b.信任度 - a.信任度 || a.name.localeCompare(b.name)),
);

const temp = computed(() =>
  Object.entries(store.data.临时角色)
    .map(([name, person]) => ({ name, ...person }))
    .sort((a, b) => b.好感度 - a.好感度 || a.name.localeCompare(b.name)),
);

const partners = computed(() =>
  Object.entries(store.data.频道.已解锁合作对象).map(([name, person]) => ({ name, ...person })),
);
</script>

<style scoped>
.subtabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  border: 1px solid var(--c-border);
  border-radius: 9px;
  background: var(--c-surface-inset);
}

.subtab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 5px 3px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--c-text-muted);
  font-size: 11px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    background 0.2s ease;
}

.subtab:hover {
  color: var(--c-text);
  background: rgba(255, 255, 255, 0.04);
}

.subtab.active {
  border-color: rgba(255, 93, 115, 0.32);
  background: var(--c-accent-soft);
  color: var(--c-accent);
}

.subtab > i {
  font-size: 10px;
}

.subcount {
  padding: 0 4px;
  border-radius: 99px;
  background: rgba(0, 0, 0, 0.28);
  font-size: 9.5px;
  line-height: 1.55;
}

.people-hint {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 7px;
  color: var(--c-text-faint);
  font-size: 10px;
}

.people-hint i {
  font-size: 9px;
}

.person-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.person {
  padding: 0;
  overflow: hidden;
}

.person[open] {
  border-color: rgba(232, 162, 63, 0.28);
}

.person-summary {
  display: block;
  padding: 9px 11px;
  cursor: pointer;
  list-style: none;
  transition: background 0.2s ease;
}

.person-summary::-webkit-details-marker {
  display: none;
}

.person-summary:hover {
  background: rgba(255, 255, 255, 0.025);
}

.person-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
}

.person-name {
  color: var(--c-text-strong);
  font-size: 12.5px;
  font-weight: 600;
}

.person-flags {
  display: inline-flex;
  gap: 4px;
}

.flag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 6px;
  border: 1px solid var(--tone-line, var(--c-border));
  border-radius: 999px;
  background: var(--tone-soft, rgba(255, 255, 255, 0.04));
  color: var(--tone, var(--c-text-muted));
  font-size: 9.5px;
  line-height: 1.75;
}

.flag i {
  font-size: 8.5px;
}

.caret {
  margin-left: auto;
  color: var(--c-text-faint);
  font-size: 9px;
  transition: transform 0.26s cubic-bezier(0.22, 0.61, 0.36, 1);
}

.person[open] .caret {
  transform: rotate(180deg);
  color: var(--c-primary);
}

.person-submeta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-top: 4px;
}

.person-submeta .temp-role {
  margin-top: 0;
}

.person-meters {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px 12px;
  margin-top: 7px;
}

.pm {
  display: grid;
  grid-template-columns: auto minmax(24px, 1fr) auto;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.pm-label {
  color: var(--c-text-faint);
  font-size: 9.5px;
  white-space: nowrap;
}

.pm-num {
  color: var(--c-text-muted);
  font-size: 10px;
  text-align: right;
}

.person-recent {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-top: 6px;
  color: var(--c-text-muted);
  font-size: 10.5px;
  line-height: 1.55;
}

.person-recent i {
  flex-shrink: 0;
  font-size: 9px;
  opacity: 0.7;
}

.person-detail {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 11px 10px;
  border-top: 1px dashed var(--c-border);
  background: rgba(255, 255, 255, 0.014);
}

.pd-row {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  gap: 7px;
}

.pd-label {
  padding-top: 1px;
  color: var(--c-accent);
  font-size: 9.5px;
  letter-spacing: 0.06em;
}

.pd-label-info {
  color: var(--c-info);
}

.pd-label-accent {
  color: var(--c-accent);
}

.pd-label-warning {
  color: var(--c-warning);
}

.pd-text {
  color: var(--c-text-muted);
  font-size: 11px;
  line-height: 1.65;
}

.temp-age {
  color: var(--c-text-muted);
  font-size: 10px;
}

.temp-role {
  margin-top: 2px;
  color: var(--c-text-muted);
  font-size: 11px;
}

.temp-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-top: 5px;
}

.temp-affection {
  color: var(--c-text-faint);
  font-size: 10px;
}

.temp-affection b {
  color: var(--c-accent);
  font-weight: 500;
}

.coop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 8px;
}

.coop {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.coop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px;
}

.coop-relation {
  color: var(--c-text);
  font-size: 11.5px;
}

.coop-fields {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 2px;
  padding-top: 6px;
  border-top: 1px dashed var(--c-border);
}

.coop-fields dt {
  color: var(--c-text-faint);
  font-size: 9.5px;
  letter-spacing: 0.05em;
}

.coop-fields dd {
  color: var(--c-text-muted);
  font-size: 11px;
  line-height: 1.6;
}

@media (max-width: 480px) {
  .subtab {
    gap: 3px;
    font-size: 10px;
  }

  .person-meters {
    grid-template-columns: 1fr;
  }
}
</style>
