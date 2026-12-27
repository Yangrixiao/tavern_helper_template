import { waitUntil } from 'async-wait-until';
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
  try {
    await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'), { timeout: 5000 });
  } catch {
    console.warn('[VESPER 状态栏] 等待 stat_data 超时，先挂载并提示未初始化。');
  }
  createApp(App).use(createPinia()).mount('#app');
});
