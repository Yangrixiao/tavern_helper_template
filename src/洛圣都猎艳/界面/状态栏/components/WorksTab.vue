<template>
  <ul v-if="works.length" class="feed-list">
    <li v-for="(work, idx) in works" :key="idx" class="feed-item is-work">
      <strong>#{{ idx + 1 }}</strong> {{ work }}
    </li>
  </ul>
  <div v-else class="empty-hint">频道尚未发布任何成品视频，快去拍下你的第一支爆款作品。</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();
const works = computed(() => store.data.博主账号.已发布作品 || []);
</script>
