<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';
import { getDaoStage, getGateAlert, getPlateInfo } from '../utils';

const props = defineProps<{
  expanded: boolean;
}>();

const emit = defineEmits<{
  (e: 'toggle'): void;
}>();

const store = useDataStore();

const mc = computed(() => store.data.主角);
const world = computed(() => store.data.世界);
const plate = computed(() => getPlateInfo(mc.value.正道声望));
const daoStage = computed(() => getDaoStage(mc.value.元炁上限));
const gateAlert = computed(() => getGateAlert(mc.value.元炁上限));
const infamousAlert = computed(() => mc.value.风月恶名 >= 15);
const qiPercent = computed(() => {
  const cap = Math.max(1, mc.value.元炁上限);
  return Math.max(0, Math.min(100, Math.round((mc.value.元炁 / cap) * 100)));
});
</script>

<template>
  <header class="plate-header" @click="emit('toggle')">
    <div class="plate-top">
      <div class="iron-token" :class="`tier-${plate.tier}`">
        <i class="fa-solid fa-scroll"></i>
        <span>外差玄字柒号</span>
        <span class="token-sub">· {{ plate.label }}</span>
      </div>
      <div class="badge-group">
        <span class="seal-badge">{{ daoStage }}</span>
        <span v-if="infamousAlert" class="seal-badge alert">恶名暗涌</span>
        <span class="collapse-hint">
          <i class="fa-solid" :class="props.expanded ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
        </span>
      </div>
    </div>

    <div class="meta-line">
      <span><i class="fa-regular fa-clock"></i> {{ world.当前时间 }}</span>
      <span>·</span>
      <span><i class="fa-solid fa-cloud-moon"></i> {{ world.天气 }}</span>
      <span>·</span>
      <span><i class="fa-solid fa-location-dot"></i> {{ world.当前区域 }}</span>
    </div>

    <div class="qi-wrap">
      <div class="qi-head">
        <span><i class="fa-solid fa-fire-flame-curved"></i> 元炁</span>
        <span class="qi-val">{{ mc.元炁 }} / {{ mc.元炁上限 }}</span>
      </div>
      <div class="qi-track">
        <div class="qi-fill" :style="{ width: `${qiPercent}%` }"></div>
      </div>
    </div>

    <div v-if="gateAlert" class="gate-banner">
      <i class="fa-solid fa-stamp"></i> {{ gateAlert }}
    </div>
  </header>
</template>
