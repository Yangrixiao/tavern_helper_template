import { waitUntil } from 'async-wait-until';
import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from './App.vue';
import './global.css';

$(async () => {
  try {
    await waitGlobalInitialized('Mvu');
    await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'), {
      timeout: 8000,
      intervalBetweenAttempts: 150,
    }).catch(() => undefined);

    const app = createApp(App);
    app.config.errorHandler = error => {
      console.error('[洛圣都猎艳 状态栏] 渲染失败', error);
      $('#app').html(
        '<div style="padding:12px 14px;color:#f5b041;font:13px/1.6 system-ui,sans-serif;">' +
          '状态栏渲染失败：' +
          String(error instanceof Error ? error.message : error) +
          '</div>',
      );
    };
    app.use(createPinia()).mount('#app');
  } catch (error) {
    console.error('[洛圣都猎艳 状态栏] 初始化失败', error);
    $('#app').html(
      '<div style="padding:12px 14px;color:#f5b041;font:13px/1.6 system-ui,sans-serif;">' +
        '状态栏初始化失败：请确认已启用酒馆助手与 MVU 脚本。' +
        '</div>',
    );
  }
});
