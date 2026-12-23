<script setup lang="ts">
export type TabKey = 'dao' | 'women' | 'contract' | 'bag';

defineProps<{
  active: TabKey;
  womenCount: number;
  contractCount: number;
  bagCount: number;
}>();

const emit = defineEmits<{
  (e: 'select', key: TabKey): void;
}>();
</script>

<template>
  <nav class="tab-bar">
    <button
      type="button"
      class="tab-btn"
      :class="{ active: active === 'dao' }"
      @click="emit('select', 'dao')"
    >
      <i class="fa-solid fa-yin-yang"></i>
      <span>道身</span>
    </button>
    <button
      type="button"
      class="tab-btn"
      :class="{ active: active === 'women' }"
      @click="emit('select', 'women')"
    >
      <i class="fa-solid fa-book-open"></i>
      <span>录册</span>
      <span class="tab-count">{{ womenCount }}</span>
    </button>
    <button
      type="button"
      class="tab-btn"
      :class="{ active: active === 'contract' }"
      @click="emit('select', 'contract')"
    >
      <i class="fa-solid fa-file-signature"></i>
      <span>契闻</span>
      <span class="tab-count">{{ contractCount }}</span>
    </button>
    <button
      type="button"
      class="tab-btn"
      :class="{ active: active === 'bag' }"
      @click="emit('select', 'bag')"
    >
      <i class="fa-solid fa-briefcase"></i>
      <span>行囊</span>
      <span class="tab-count">{{ bagCount }}</span>
    </button>
  </nav>
</template>
