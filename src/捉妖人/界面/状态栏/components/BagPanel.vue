<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const bagItems = computed(() => Object.entries(store.data.主角.随身行囊));
</script>

<template>
  <section>
    <div class="sec-block">
      <h3 class="sec-title">随身行囊与封魂器物</h3>
      <div v-if="bagItems.length > 0">
        <div v-for="[itemName, desc] in bagItems" :key="itemName" class="kv-row">
          <span class="kv-key">{{ itemName }}</span>
          <span class="kv-val">{{ desc }}</span>
        </div>
      </div>
      <div v-else class="empty-note">行囊空空如也</div>
    </div>
  </section>
</template>
