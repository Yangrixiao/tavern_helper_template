<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const contracts = computed(() => Object.entries(store.data.委托与契约.定期复诊契));
const quests = computed(() => Object.entries(store.data.委托与契约.进行中委托));
const altars = computed(() => store.data.世界.已辟私坛);
const rumors = computed(() => store.data.世界.江湖风闻);
</script>

<template>
  <section>
    <div class="sec-block">
      <h3 class="sec-title">定期复诊契</h3>
      <div v-if="contracts.length > 0">
        <div v-for="[name, terms] in contracts" :key="name" class="contract-card">
          <div class="contract-head"><i class="fa-solid fa-stamp"></i> {{ name }}</div>
          <div class="contract-body">{{ terms }}</div>
        </div>
      </div>
      <div v-else class="empty-note">暂未立下奉身抵煞契</div>
    </div>

    <div class="sec-block">
      <h3 class="sec-title">进行中委托</h3>
      <div v-if="quests.length > 0">
        <div v-for="[title, detail] in quests" :key="title" class="kv-row">
          <span class="kv-key">{{ title }}</span>
          <span class="kv-val">{{ detail }}</span>
        </div>
      </div>
      <div v-else class="empty-note">暂无接手案由</div>
    </div>

    <div class="sec-block">
      <h3 class="sec-title">已辟私坛暗室</h3>
      <div v-if="altars.length > 0" class="chip-list">
        <span v-for="(altar, idx) in altars" :key="idx" class="chip">{{ altar }}</span>
      </div>
      <div v-else class="empty-note">尚未在州府租辟私坛</div>
    </div>

    <div class="sec-block">
      <h3 class="sec-title">江湖风闻</h3>
      <ul v-if="rumors.length > 0" class="news-list">
        <li v-for="(item, idx) in rumors" :key="idx">{{ item }}</li>
      </ul>
      <div v-else class="empty-note">暂无新风闻</div>
    </div>
  </section>
</template>
