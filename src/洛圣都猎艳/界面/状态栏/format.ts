import type { Schema } from '../../schema';

export type Tone = 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'trust' | 'money' | 'neutral';

export const STAGES = ['起步', '新锐', '上升', '热门', '一线', '顶流'] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_FLOOR: Record<Stage, number> = {
  起步: 0,
  新锐: 1000,
  上升: 10000,
  热门: 100000,
  一线: 500000,
  顶流: 2000000,
};

const STAGE_FLOOR_TEXT: Record<Stage, string> = {
  起步: '0',
  新锐: '1 千',
  上升: '1 万',
  热门: '10 万',
  一线: '50 万',
  顶流: '200 万',
};

export function stageFloorText(stage: Stage): string {
  return STAGE_FLOOR_TEXT[stage];
}

export function stageIndexOf(stage: Stage): number {
  return STAGES.indexOf(stage);
}

export function nextStageOf(stage: Stage): Stage | null {
  const index = stageIndexOf(stage);
  if (index < 0 || index >= STAGES.length - 1) return null;
  return STAGES[index + 1] ?? null;
}

export function stageProgress(stage: Stage, fans: number): number {
  const next = nextStageOf(stage);
  if (!next) return 100;
  const floor = STAGE_FLOOR[stage];
  const ceil = STAGE_FLOOR[next];
  if (ceil <= floor) return 100;
  return Math.max(0, Math.min(100, ((fans - floor) / (ceil - floor)) * 100));
}

export function stageTone(stage: Stage): Tone {
  switch (stage) {
    case '起步':
      return 'neutral';
    case '新锐':
      return 'info';
    case '上升':
      return 'primary';
    case '热门':
      return 'warning';
    case '一线':
      return 'accent';
    default:
      return 'accent';
  }
}

export function formatInt(value: number): string {
  return Math.round(value).toLocaleString('en-US');
}

export function compactCount(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 100000000) return `${trimDecimal(value / 100000000)}亿`;
  if (abs >= 10000) return `${trimDecimal(value / 10000)}万`;
  return formatInt(value);
}

function trimDecimal(value: number): string {
  return (Math.round(value * 10) / 10).toLocaleString('en-US', { maximumFractionDigits: 1 });
}

export function formatMoney(value: number): string {
  const negative = value < 0;
  const rounded = Math.round(Math.abs(value) * 100) / 100;
  const isWhole = Number.isInteger(rounded);
  const text = rounded.toLocaleString('en-US', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${negative ? '-' : ''}$${text}`;
}

export function signedMoney(value: number): string {
  return value > 0 ? `+${formatMoney(value)}` : formatMoney(value);
}

export function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return iso;
  return `${Number(match[2])}月${Number(match[3])}日`;
}

function toUtcDay(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return null;
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

/** 距到期日还有几天；当天为 0，已过期为负数。无法解析时返回 null。 */
export function daysUntil(dueIso: string, todayIso: string): number | null {
  const due = toUtcDay(dueIso);
  const today = toUtcDay(todayIso);
  if (due === null || today === null) return null;
  return Math.round((due - today) / 86400000);
}

export function dueLabel(dueIso: string, todayIso: string): string {
  const days = daysUntil(dueIso, todayIso);
  if (days === null) return dueIso;
  if (days === 0) return '今天到期';
  if (days === 1) return '明天到期';
  if (days > 0) return `还有 ${days} 天`;
  return `已逾期 ${Math.abs(days)} 天`;
}

export function moodTone(mood: Schema['频道']['粉丝情绪']['总体情绪']): Tone {
  switch (mood) {
    case '狂热':
      return 'primary';
    case '期待':
      return 'info';
    case '失望':
      return 'warning';
    case '愤怒':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function relationTone(stage: Schema['角色'][string]['关系阶段']): Tone {
  switch (stage) {
    case '认识':
      return 'info';
    case '熟络':
      return 'success';
    case '暧昧':
    case '亲密':
    case '恋人':
      return 'accent';
    case '疏远':
      return 'warning';
    default:
      return 'neutral';
  }
}

export function heatTone(level: Schema['频道']['作品档案'][string]['热度等级']): Tone {
  switch (level) {
    case '温':
      return 'info';
    case '热':
      return 'warning';
    case '爆':
      return 'accent';
    default:
      return 'neutral';
  }
}

export function billTone(status: Schema['财务']['待缴账单'][string]['状态']): Tone {
  switch (status) {
    case '已缴':
      return 'success';
    case '逾期':
      return 'danger';
    default:
      return 'warning';
  }
}

export function deviceTone(status: Schema['设备'][string]['状态']): Tone {
  switch (status) {
    case '良好':
      return 'success';
    case '磨损':
      return 'warning';
    default:
      return 'danger';
  }
}

export function eventTone(status: Schema['世界']['已触发事件'][string]['状态']): Tone {
  switch (status) {
    case '进行中':
      return 'primary';
    case '已解决':
      return 'success';
    case '已触发':
      return 'info';
    default:
      return 'neutral';
  }
}

export function appointmentTone(status: Schema['世界']['近期事务'][string]['状态']): Tone {
  switch (status) {
    case '已赴约':
      return 'success';
    case '逾期':
      return 'danger';
    case '已取消':
      return 'neutral';
    default:
      return 'info';
  }
}

export function appointmentIcon(type: Schema['世界']['近期事务'][string]['类型']): string {
  switch (type) {
    case '拍摄':
      return 'fa-solid fa-clapperboard';
    case '约会':
      return 'fa-solid fa-heart';
    case '账单':
      return 'fa-solid fa-file-invoice-dollar';
    case '活动':
      return 'fa-solid fa-champagne-glasses';
    case '行业':
      return 'fa-solid fa-briefcase';
    default:
      return 'fa-solid fa-circle-dot';
  }
}

export function weatherIcon(weather: Schema['世界']['天气']): string {
  switch (weather) {
    case '晴':
      return 'fa-solid fa-sun';
    case '多云':
      return 'fa-solid fa-cloud-sun';
    case '阴':
      return 'fa-solid fa-cloud';
    case '小雨':
      return 'fa-solid fa-cloud-rain';
    case '大雨':
      return 'fa-solid fa-cloud-showers-heavy';
    default:
      return 'fa-solid fa-temperature-high';
  }
}

const EXPERIENCE_LABELS = ['处女', '边缘', '青涩', '正常', '熟练', '老手', '放纵'] as const;

export function experienceLabel(tier: number): string {
  const index = Math.max(1, Math.min(7, Math.round(tier))) - 1;
  return EXPERIENCE_LABELS[index] ?? `${tier} 档`;
}
