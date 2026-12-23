export const GATES = [100, 300, 600, 1000, 2000, 3000] as const;

export function getDaoStage(cap: number): string {
  if (cap <= 100) return '凡躯';
  if (cap <= 300) return '通窍';
  if (cap <= 600) return '得法';
  if (cap <= 1000) return '成道';
  if (cap <= 2000) return '宗师';
  if (cap <= 3000) return '通神';
  return '天人';
}

export interface PlateInfo {
  label: string;
  tier: 'plain' | 'bronze' | 'silver' | 'gold';
  discount: string;
  commission: string;
  privilege: string;
  nextThreshold: number | null;
}

export function getPlateInfo(rep: number): PlateInfo {
  if (rep >= 150) {
    return {
      label: '金纹玄铁牌',
      tier: 'gold',
      discount: '官坊六折 · 可兑地级器物',
      commission: '妖材免抽成',
      privilege: '九州免检 · 查九脉外门 · 压地方风闻 · 公主女官特召 · 暗庇私坛',
      nextThreshold: null,
    };
  }
  if (rep >= 80) {
    return {
      label: '银纹玄铁牌',
      tier: 'silver',
      discount: '官坊七折 · 开放玄级器物',
      commission: '官抽一成',
      privilege: '直入勋宅别院 · 免香火调阴档 · 斩低阶邪修 · 夜入诏狱提审',
      nextThreshold: 150,
    };
  }
  if (rep >= 30) {
    return {
      label: '铜纹玄铁牌',
      tier: 'bronze',
      discount: '官坊八折 · 可借制式黄器',
      commission: '官抽一成半',
      privilege: '调坊卒封坊 · 阅县衙旧卷 · 接女书吏火漆密令与私宅单',
      nextThreshold: 80,
    };
  }
  return {
    label: '素面玄铁牌',
    tier: 'plain',
    discount: '官坊九折（黄级）',
    commission: '官抽两成',
    privilege: '夜行无阻 · 揭白榜小案 · 入民宅坊巷查煞（禁入勋宅诏狱）',
    nextThreshold: 30,
  };
}

export function getGateAlert(cap: number): string | null {
  if ((GATES as readonly number[]).includes(cap)) {
    const req = Math.round(cap * 0.3);
    return `撞关 ${cap}：须同轮前穴采元阴当量 ≥ ${req} 之女子破关`;
  }
  return null;
}

export function getPoisonStacks(poison: number): number {
  return Math.floor(Math.max(0, poison) / 5);
}
