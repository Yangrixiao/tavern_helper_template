export function fmtMoney(val: number): string {
  const n = Number.isFinite(val) ? Math.max(0, val) : 0;
  return '$' + n.toLocaleString('en-US');
}

export function fmtCount(val: number): string {
  const n = Number.isFinite(val) ? Math.max(0, val) : 0;
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, '') + '万';
  return n.toLocaleString('en-US');
}

export function riskLevelInfo(val: number): { cls: 'safe' | 'accent' | 'danger'; text: string } {
  const n = Number.isFinite(val) ? Math.min(100, Math.max(0, val)) : 0;
  if (n >= 66) return { cls: 'danger', text: '高危预警' };
  if (n >= 31) return { cls: 'accent', text: '熟人起疑' };
  return { cls: 'safe', text: '隐匿安全' };
}

export function getPrivacyBadgeClass(proto: string): string {
  const p = String(proto || '未签约');
  if (p.includes('公开') || p.includes('放飞')) return 'is-open';
  if (p.includes('私享') || p.includes('露脸')) return 'is-vip';
  if (p.includes('遮掩') || p.includes('蒙面') || p.includes('眼罩') || p.includes('打码')) return 'is-mask';
  return '';
}
