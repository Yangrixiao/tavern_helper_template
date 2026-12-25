<template>
  <div class="character-panel">
    <div v-if="sortedEntries.length === 0" class="empty-state">
      <i class="fa-solid fa-venus empty-icon"></i>
      <p>尚未收录任何目标女性档案</p>
    </div>

    <div v-else class="char-list">
      <div v-for="[name, char] in sortedEntries" :key="name" class="char-card">
        <div class="char-head">
          <div class="char-identity">
            <span class="rank-badge" :class="rankClass(char.评级)">{{ char.评级 || 'C' }}</span>
            <span class="char-name">{{ name }}</span>
          </div>
          <span v-if="char.关系" class="relation-pill">{{ char.关系 }}</span>
        </div>

        <!-- 态度六阶段 -->
        <div class="attitude-block">
          <div class="attitude-head">
            <span class="attitude-label">
              <i class="fa-solid fa-heart icon-accent"></i>
              态度阶段
            </span>
            <span class="attitude-text">
              {{ char.态度阶段 }}/6 · {{ attitudeLabel(char.态度阶段) }}
            </span>
          </div>
          <div class="attitude-bars">
            <span
              v-for="step in 6"
              :key="step"
              class="attitude-seg"
              :class="{ filled: step <= char.态度阶段, high: step <= char.态度阶段 && char.态度阶段 >= 5 }"
            ></span>
          </div>
        </div>

        <!-- 名器开发 -->
        <div v-if="char.名器开发" class="detail-row">
          <span class="detail-label">
            <i class="fa-solid fa-fire-flame-curved icon-primary"></i>
            名器开发
          </span>
          <span class="detail-val">{{ char.名器开发 }}</span>
        </div>

        <!-- 备注（可展开） -->
        <div v-if="char.备注" class="note-box" @click="toggleNote(name)">
          <div class="note-head">
            <span class="detail-label">
              <i class="fa-regular fa-note-sticky"></i>
              档案备注
            </span>
            <i
              class="fa-solid note-chevron"
              :class="expandedNotes[name] ? 'fa-chevron-up' : 'fa-chevron-down'"
            ></i>
          </div>
          <p class="note-text" :class="{ clamped: !expandedNotes[name] }">{{ char.备注 }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Schema } from '../../../schema';

const props = defineProps<{
  characters: Schema['女性'];
}>();

const expandedNotes = reactive<Record<string, boolean>>({});

function toggleNote(name: string) {
  expandedNotes[name] = !expandedNotes[name];
}

function rankWeight(rank: string): number {
  const upper = (rank || '').toUpperCase();
  if (upper.startsWith('S')) return 4;
  if (upper.startsWith('A')) return 3;
  if (upper.startsWith('B')) return 2;
  return 1;
}

function rankClass(rank: string): string {
  const upper = (rank || '').toUpperCase();
  if (upper.startsWith('S')) return 'rank-s';
  if (upper.startsWith('A')) return 'rank-a';
  if (upper.startsWith('B')) return 'rank-b';
  return 'rank-c';
}

function attitudeLabel(stage: number): string {
  const map: Record<number, string> = {
    1: '陌生警惕',
    2: '产生兴趣',
    3: '暧昧试探',
    4: '沉沦动情',
    5: '彻底臣服',
    6: '死心塌地',
  };
  return map[Math.round(stage)] ?? `阶段 ${stage}`;
}

const sortedEntries = computed(() => {
  return Object.entries(props.characters ?? {}).sort(([, a], [, b]) => {
    const rw = rankWeight(b.评级) - rankWeight(a.评级);
    if (rw !== 0) return rw;
    return (b.态度阶段 ?? 0) - (a.态度阶段 ?? 0);
  });
});
</script>

<style scoped>
.char-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.char-card {
  background: var(--c-surface-elevated);
  border: 1px solid var(--c-border-subtle);
  border-radius: 10px;
  padding: 11px 13px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.char-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.char-identity {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.rank-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 20px;
  padding: 0 6px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.rank-s {
  background: linear-gradient(135deg, #d4a853, #f3d285);
  color: #151218;
  box-shadow: 0 0 8px rgba(212, 168, 83, 0.45);
}

.rank-a {
  background: var(--c-accent-soft);
  color: var(--c-accent);
  border: 1px solid rgba(232, 63, 111, 0.45);
}

.rank-b {
  background: var(--c-tier-high-soft);
  color: var(--c-tier-high);
  border: 1px solid rgba(192, 132, 252, 0.4);
}

.rank-c {
  background: rgba(255, 255, 255, 0.08);
  color: var(--c-text-muted);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.char-name {
  font-weight: 700;
  font-size: 13.5px;
  color: var(--c-text);
}

.relation-pill {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--c-text-muted);
}

.attitude-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.attitude-head {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
}

.attitude-label {
  color: var(--c-text-muted);
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.attitude-text {
  color: var(--c-accent);
  font-weight: 600;
}

.attitude-bars {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
}

.attitude-seg {
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  transition: background-color 0.25s;
}

.attitude-seg.filled {
  background: var(--c-accent);
}

.attitude-seg.high {
  background: linear-gradient(90deg, var(--c-accent), var(--c-primary));
}

.detail-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  background: rgba(212, 168, 83, 0.06);
  border: 1px solid rgba(212, 168, 83, 0.16);
  padding: 5px 8px;
  border-radius: 6px;
}

.detail-label {
  flex-shrink: 0;
  color: var(--c-text-muted);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
}

.detail-val {
  color: var(--c-primary);
  text-align: right;
  font-weight: 500;
}

.note-box {
  background: rgba(0, 0, 0, 0.22);
  border-radius: 6px;
  padding: 6px 8px;
  cursor: pointer;
}

.note-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3px;
}

.note-chevron {
  font-size: 10px;
  color: var(--c-text-dim);
}

.note-text {
  font-size: 12px;
  color: var(--c-text-muted);
  line-height: 1.5;
  white-space: pre-wrap;
}

.note-text.clamped {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.empty-state {
  text-align: center;
  padding: 24px 12px;
  color: var(--c-text-muted);
}

.empty-icon {
  font-size: 22px;
  color: var(--c-text-dim);
  margin-bottom: 6px;
}

.icon-accent {
  color: var(--c-accent);
}

.icon-primary {
  color: var(--c-primary);
}
</style>
