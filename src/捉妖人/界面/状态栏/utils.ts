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
}

export function getPlateInfo(rep: number): PlateInfo {
  if (rep >= 150) return { label: '金纹玄铁牌', tier: 'gold' };
  if (rep >= 80) return { label: '银纹玄铁牌', tier: 'silver' };
  if (rep >= 30) return { label: '铜纹玄铁牌', tier: 'bronze' };
  return { label: '素面玄铁牌', tier: 'plain' };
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
