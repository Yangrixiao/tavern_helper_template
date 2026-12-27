import { defineStore } from 'pinia';
import { Schema } from '../../schema';
import initialStatData from './initial-data.json';

/**
 * 状态栏数据源。
 *
 * 不直接用 defineMvuDataStore：当内嵌世界书还没导入、MVU 把 stat_data 写成 {} 时，
 * 它会在建 store 时 Schema.parse 抛 ZodError，整个楼层白屏。
 * 这里用 safeParse + 开局数据兜底 + 1 秒轮询，变量就绪后自动切回真实数据。
 */
export const useDataStore = defineStore('vesper-status-data', () => {
  const data = ref<Schema>(Schema.parse(initialStatData));
  const ready = ref(false);

  function sync() {
    const statData = _.get(
      getVariables({ type: 'message', message_id: getCurrentMessageId() }),
      'stat_data',
    );
    const result = Schema.safeParse(statData);
    if (!result.success) {
      return;
    }
    if (!_.isEqual(data.value, result.data)) {
      data.value = result.data;
    }
    ready.value = true;
  }

  sync();
  useIntervalFn(sync, 1000);

  return { data, ready };
});
