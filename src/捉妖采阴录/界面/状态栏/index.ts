import App from './App.vue';
import './global.css';

async function waitForStatData(maxWaitMs = 3000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    try {
      const vars = getVariables({ type: 'message', message_id: getCurrentMessageId() });
      if (_.has(vars, 'stat_data')) {
        return;
      }
    } catch {
      // 忽略尚未就绪的读取异常
    }
    await new Promise(resolve => setTimeout(resolve, 150));
  }
}

$(async () => {
  try {
    await waitGlobalInitialized('Mvu');
    await waitForStatData(3000);
    const app = createApp(App);
    app.config.errorHandler = error => {
      console.error('[捉妖采阴录 状态栏] 渲染失败', error);
      $('#app').html(
        '<div style="padding:12px 14px;color:#f3a6ad;font:13px/1.6 sans-serif;">' +
          '玄阴玉简渲染失败：' +
          String(error instanceof Error ? error.message : error) +
          '</div>',
      );
    };
    app.use(createPinia()).mount('#app');
  } catch (error) {
    console.error('[捉妖采阴录 状态栏] 初始化失败', error);
    $('#app').html(
      '<div style="padding:12px 14px;color:#f3a6ad;font:13px/1.6 sans-serif;">' +
        '玄阴玉简初始化失败：请确认已启用酒馆助手与 MVU 变量脚本。' +
        '</div>',
    );
  }
});
