<script setup lang="ts">
import { computed, ref } from 'vue';
import BagPanel from './components/BagPanel.vue';
import ContractIntelPanel from './components/ContractIntelPanel.vue';
import DaoBodyPanel from './components/DaoBodyPanel.vue';
import HeaderPlate from './components/HeaderPlate.vue';
import TabBar, { type TabKey } from './components/TabBar.vue';
import WomenLedgerPanel from './components/WomenLedgerPanel.vue';
import { useDataStore } from './store';

const store = useDataStore();
const expanded = ref(true);
const activeTab = ref<TabKey>('dao');

const isInfamous = computed(() => store.data.主角.风月恶名 >= 15);
const womenCount = computed(() => Object.keys(store.data.录册女子).length);
const contractCount = computed(
  () =>
    Object.keys(store.data.委托与契约.进行中委托).length +
    Object.keys(store.data.委托与契约.定期复诊契).length,
);
const bagCount = computed(() => Object.keys(store.data.主角.随身行囊).length);
</script>

<template>
  <div class="scroll-shell" :class="{ 'is-infamous': isInfamous }">
    <HeaderPlate :expanded="expanded" @toggle="expanded = !expanded" />

    <template v-if="expanded">
      <TabBar
        :active="activeTab"
        :women-count="womenCount"
        :contract-count="contractCount"
        :bag-count="bagCount"
        @select="activeTab = $event"
      />
      <main class="panel-body">
        <DaoBodyPanel v-if="activeTab === 'dao'" />
        <WomenLedgerPanel v-else-if="activeTab === 'women'" />
        <ContractIntelPanel v-else-if="activeTab === 'contract'" />
        <BagPanel v-else />
      </main>
    </template>
  </div>
</template>
