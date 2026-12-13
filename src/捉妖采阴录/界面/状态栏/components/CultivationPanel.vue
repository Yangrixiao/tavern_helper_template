<template>
  <div>
    <div class="section-title">捉妖七重境</div>
    <div class="realm-ladder">
      <div
        v-for="(realm, index) in REALMS"
        :key="realm"
        class="realm-step"
        :class="{
          passed: currentIdx >= 0 && index < currentIdx,
          current: index === currentIdx,
        }"
      >
        {{ realm }}
      </div>
    </div>

    <div class="gap-tip">
      <strong>破境提示：</strong>{{ gapText }}
    </div>

    <div class="section-title">已掌捉妖与采阴术法</div>
    <div v-if="skills.length === 0" class="empty-tip">尚未习得术法。</div>
    <div v-else class="skills-wrap">
      <span v-for="skill in skills" :key="skill" class="skill-tag">
        <i class="fa-solid fa-khanda"></i>
        {{ skill }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const REALMS = [
  '引气入门',
  '凝阴小成',
  '镇煞通玄',
  '化阴御妖',
  '玄阴大成',
  '破妄宗师',
  '万阴之主',
] as const;

const store = useDataStore();

const hero = computed(() => store.data.主角);
const currentIdx = computed(() => REALMS.indexOf(hero.value.捉妖境界));
const skills = computed(() => hero.value.掌握术法 || []);

const gapText = computed(() => {
  const gap = Math.max(0, hero.value.突破所需阴气 - hero.value.当前阴气);
  if (gap === 0) {
    return '丹田阴气已盈，随时可运转法诀突破下一重境界！';
  }
  return `距突破下一境尚差 ${gap} 点精纯阴气`;
});
</script>

<style scoped>
.section-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--c-primary);
  letter-spacing: 1px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.section-title::before {
  content: '';
  width: 3px;
  height: 12px;
  border-radius: 2px;
  background: var(--c-accent);
}

.realm-ladder {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
  margin-bottom: 10px;
}

.realm-step {
  text-align: center;
  padding: 5px 2px;
  border-radius: 5px;
  font-size: 11px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.24);
  color: var(--c-text-muted);
}

.realm-step.passed {
  border-color: var(--c-success-border);
  color: var(--c-success);
  background: var(--c-success-soft);
}

.realm-step.current {
  border-color: var(--c-primary);
  background: var(--c-primary-soft);
  color: var(--c-primary);
  font-weight: 700;
}

.gap-tip {
  font-size: 12px;
  color: var(--c-text-secondary);
  margin-bottom: 12px;
}

.gap-tip strong {
  color: var(--c-text-primary);
}

.skills-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.skill-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border);
  color: var(--c-text-primary);
  font-size: 12px;
}

.skill-tag i {
  color: var(--c-accent-bright);
  font-size: 10.5px;
}

.empty-tip {
  text-align: center;
  padding: 14px 8px;
  color: var(--c-text-muted);
  font-size: 12px;
  border: 1px dashed var(--c-border);
  border-radius: 7px;
}

@media (max-width: 520px) {
  .realm-ladder {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
