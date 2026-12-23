<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';
import { getPlateInfo, getPoisonStacks } from '../utils';

const store = useDataStore();
const mc = computed(() => store.data.主角);
const plate = computed(() => getPlateInfo(mc.value.正道声望));
const poisonStacks = computed(() => getPoisonStacks(mc.value.丹毒));
</script>

<template>
  <section>
    <div class="sec-block">
      <h3 class="sec-title">道身概况</h3>
      <div class="stat-grid">
        <div class="stat-card">
          <small>现银</small>
          <strong>{{ mc.银两 }} 两</strong>
        </div>
        <div class="stat-card" :class="{ warn: mc.丹毒 >= 5 }">
          <small>丹毒</small>
          <strong>
            {{ mc.丹毒 }}
            <span v-if="poisonStacks > 0">（九折×{{ poisonStacks }}）</span>
          </strong>
        </div>
        <div class="stat-card">
          <small>正道声望</small>
          <strong>
            {{ mc.正道声望 }}
            <span v-if="plate.nextThreshold !== null"> / {{ plate.nextThreshold }}</span>
          </strong>
        </div>
        <div class="stat-card" :class="{ warn: mc.风月恶名 >= 15 }">
          <small>风月恶名</small>
          <strong>{{ mc.风月恶名 }}</strong>
        </div>
      </div>
    </div>

    <div class="sec-block">
      <h3 class="sec-title">腰牌权责 · {{ plate.label }}</h3>
      <div class="kv-row">
        <span class="kv-key">官权</span>
        <span class="kv-val">{{ plate.privilege }}</span>
      </div>
      <div class="kv-row">
        <span class="kv-key">交易</span>
        <span class="kv-val">{{ plate.discount }} · {{ plate.commission }}</span>
      </div>
      <div class="kv-row">
        <span class="kv-key">师承</span>
        <span class="kv-val">{{ mc.师承 }}</span>
      </div>
    </div>

    <div class="sec-block">
      <h3 class="sec-title">掌握本领</h3>
      <div v-if="mc.掌握本领.length > 0" class="chip-list">
        <span v-for="(skill, idx) in mc.掌握本领" :key="idx" class="chip">{{ skill }}</span>
      </div>
      <div v-else class="empty-note">暂未录得本领</div>
    </div>
  </section>
</template>
