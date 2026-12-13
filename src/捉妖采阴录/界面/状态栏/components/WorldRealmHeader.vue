<template>
  <div class="header-wrap">
    <div
      class="header-bar"
      :class="{ 'is-collapsed': collapsed }"
      @click="emit('toggle-collapse')"
    >
      <div class="brand-group">
        <div class="seal-badge">玄阴<br />玉简</div>
        <div class="realm-col">
          <div class="realm-row">
            <span class="realm-name">{{ hero.捉妖境界 }}</span>
            <span v-if="canBreak" class="break-pill">
              <i class="fa-solid fa-fire-flame-curved"></i>
              可破境
            </span>
          </div>
          <div class="yin-bar-wrap">
            <div class="yin-track">
              <div class="yin-fill" :style="{ width: `${yinPercent}%` }"></div>
            </div>
            <span class="yin-num">
              阴气 <strong>{{ hero.当前阴气 }}</strong> / {{ hero.突破所需阴气 }}
            </span>
          </div>
        </div>
      </div>

      <div class="meta-right">
        <span class="meta-chip silver">
          <i class="fa-solid fa-coins"></i>
          <strong>{{ hero.银两 }} 两</strong>
        </span>
        <span class="meta-chip loc">
          <i class="fa-solid fa-location-dot"></i>
          <span>{{ world.当前区域 }}</span>
        </span>
        <button
          type="button"
          class="toggle-btn"
          @click.stop="emit('toggle-collapse')"
        >
          <span>{{ collapsed ? '展卷' : '收卷' }}</span>
          <i :class="collapsed ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-up'"></i>
        </button>
      </div>
    </div>

    <div v-if="!collapsed" class="context-strip">
      <span>
        <i class="fa-regular fa-clock"></i>
        时辰：<strong>{{ world.当前时间 }}</strong>
      </span>
      <span>
        <i class="fa-solid fa-cloud-moon-rain"></i>
        天象：<strong>{{ world.天气 }}</strong>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

defineProps<{
  collapsed: boolean;
}>();

const emit = defineEmits<{
  'toggle-collapse': [];
}>();

const store = useDataStore();

const world = computed(() => store.data.世界);
const hero = computed(() => store.data.主角);

const yinPercent = computed(() => {
  const need = Math.max(1, hero.value.突破所需阴气 || 1);
  return Math.min(100, Math.round((hero.value.当前阴气 / need) * 100));
});

const canBreak = computed(() => hero.value.当前阴气 >= hero.value.突破所需阴气);
</script>

<style scoped>
.header-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: linear-gradient(90deg, rgba(40, 30, 34, 0.94), rgba(24, 18, 21, 0.96));
  border-bottom: 1px solid var(--c-border);
  cursor: pointer;
  user-select: none;
}

.header-bar.is-collapsed {
  border-bottom: none;
}

.brand-group {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.seal-badge {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  border: 1.5px solid var(--c-accent);
  background: linear-gradient(135deg, rgba(201, 56, 68, 0.34), rgba(112, 18, 28, 0.48));
  color: #ffe0e3;
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 12px;
  line-height: 1.15;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  letter-spacing: 1px;
  box-shadow: inset 0 0 8px rgba(201, 56, 68, 0.36);
  flex-shrink: 0;
}

.realm-col {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 155px;
}

.realm-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.realm-name {
  color: var(--c-primary);
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 1px;
}

.break-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 999px;
  color: #fff2f3;
  background: var(--c-accent);
  box-shadow: 0 0 10px rgba(201, 56, 68, 0.55);
  animation: pulseGlow 1.8s infinite;
}

@keyframes pulseGlow {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.62;
  }
}

.yin-bar-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.yin-track {
  width: 114px;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  overflow: hidden;
  border: 1px solid var(--c-border);
}

.yin-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--c-accent), #e6685c, var(--c-primary));
  transition: width 0.35s ease;
}

.yin-num {
  font-size: 11.5px;
  color: var(--c-text-muted);
  white-space: nowrap;
}

.yin-num strong {
  color: var(--c-text-primary);
  font-weight: 600;
}

.meta-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-left: auto;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--c-border);
  font-size: 12px;
  color: var(--c-text-primary);
}

.meta-chip i {
  color: var(--c-primary);
  font-size: 11px;
}

.meta-chip.silver strong {
  color: var(--c-primary);
}

.toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--c-border-strong);
  background: var(--c-primary-soft);
  color: var(--c-primary);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.toggle-btn:hover {
  background: var(--c-primary-hover);
}

.context-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
  padding: 7px 14px;
  background: var(--c-bg-subtle);
  border-bottom: 1px solid var(--c-border);
  font-size: 12px;
  color: var(--c-text-muted);
}

.context-strip i {
  color: var(--c-primary);
  margin-right: 4px;
  font-size: 11px;
}

.context-strip strong {
  color: var(--c-text-primary);
  font-weight: 500;
}

@media (max-width: 520px) {
  .header-bar {
    padding: 9px 10px;
  }
  .context-strip {
    padding: 6px 10px;
  }
}
</style>
