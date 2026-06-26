import type { BaZiData, DestinyReport, BirthInfo, WuXingAnalysis } from '../types';
import { calculateBaZi, getDayMasterWuXing } from './baZiCalculator';
import { calculateWuXing } from './wuXingAnalysis';
import {
  personalityTexts,
  careerTexts,
  wealthTexts,
  loveTexts,
  healthTexts,
} from '../data/interpretationTexts';

export function generateDestinyReport(birthInfo: BirthInfo): DestinyReport {
  const baZi = calculateBaZi(birthInfo);
  const wuXing = calculateWuXing(baZi);
  const dayMasterWuXing = getDayMasterWuXing(baZi);

  const personality = personalityTexts[dayMasterWuXing] || [];
  const career = careerTexts[dayMasterWuXing] || '';
  const wealth = wealthTexts[dayMasterWuXing] || '';
  const love = loveTexts[dayMasterWuXing] || '';
  const health = healthTexts[dayMasterWuXing] || '';

  return {
    baZi,
    wuXing,
    personality,
    career,
    wealth,
    love,
    health,
  };
}

export function getWuXingAdvice(wuXing: WuXingAnalysis): string {
  return `您的八字中${wuXing.strongest}最旺，${wuXing.weakest}偏弱。建议在日常生活中多使用${wuXing.xiYongShen.join('、')}相关的元素来平衡五行，尽量避开${wuXing.jiShen.join('、')}相关的事物。`;
}
