<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const womenEntries = computed(() => Object.entries(store.data.录册女子));
</script>

<template>
  <section>
    <div v-if="womenEntries.length === 0" class="empty-note">当前在场暂无录册女子</div>

    <details v-for="[name, w] in womenEntries" :key="name" class="woman-card">
      <summary class="woman-summary">
        <div>
          <div class="woman-name">
            {{ name }}
            <span v-if="w.随行状态 === '随行'" class="seal-badge">随行</span>
          </div>
          <div class="woman-sub">{{ w.品阶 }} · 元阴 {{ w.元阴当量 }} · 累贡 {{ w.累计贡献元炁 }}</div>
        </div>
        <span class="woman-stage">{{ w.关系与沉沦度 }}</span>
      </summary>

      <div class="woman-detail">
        <div class="stamp-row">
          <span class="cinnabar-stamp" :class="{ broken: w.前穴首破 === '已' }">
            前穴·{{ w.前穴首破 === '已' ? '已破' : '未破' }}
          </span>
          <span class="cinnabar-stamp" :class="{ broken: w.后庭首破 === '已' }">
            后庭·{{ w.后庭首破 === '已' ? '已破' : '未破' }}
          </span>
          <span class="cinnabar-stamp" :class="{ broken: w.口喉首破 === '已' }">
            口喉·{{ w.口喉首破 === '已' ? '已破' : '未破' }}
          </span>
          <span v-if="w.玄阴奴印 === '已种'" class="cinnabar-stamp enslaved">玄阴奴印·已种</span>
        </div>

        <div class="field-line"><span class="field-label">身份与原形</span>{{ w.身份与原形 }}</div>
        <div class="field-line"><span class="field-label">年龄与体态</span>{{ w.年龄与体态 }}</div>
        <div class="field-line"><span class="field-label">命门与软肋</span>{{ w.命门与软肋 }}</div>
        <div class="field-line"><span class="field-label">外貌与身材</span>{{ w.外貌与身材 }}</div>
        <div class="field-line"><span class="field-label">衣饰与失守</span>{{ w.衣饰与失守 }}</div>
        <div class="field-line"><span class="field-label">名器潜质</span>{{ w.名器潜质 }}</div>
        <div class="field-line"><span class="field-label">非人特征</span>{{ w.非人特征 }}</div>
        <div class="field-line"><span class="field-label">调教与留痕</span>{{ w.调教与留痕记录 }}</div>
      </div>
    </details>
  </section>
</template>
