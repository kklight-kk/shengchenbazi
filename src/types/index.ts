export interface GanZhi {
  gan: string;
  zhi: string;
  ganWuXing: string;
  zhiWuXing: string;
}

export interface BaZiData {
  year: GanZhi;
  month: GanZhi;
  day: GanZhi;
  hour: GanZhi;
}

export interface WuXingAnalysis {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
  total: number;
  strongest: string;
  weakest: string;
  xiYongShen: string[];
  jiShen: string[];
}

export interface DestinyReport {
  baZi: BaZiData;
  wuXing: WuXingAnalysis;
  personality: string[];
  career: string;
  wealth: string;
  love: string;
  health: string;
}

export interface BirthInfo {
  year: number;
  month: number;
  day: number;
  hour: number;
  gender: 'male' | 'female';
}

export type WuXingType = 'wood' | 'fire' | 'earth' | 'metal' | 'water';
