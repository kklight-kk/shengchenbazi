import type { BaZiData, WuXingAnalysis, WuXingType } from '../types';
import { WU_XING_NAMES } from '../data/ganZhi';

const GAN_WEIGHT = 3;
const ZHI_WEIGHT = 2;

export function calculateWuXing(baZi: BaZiData): WuXingAnalysis {
  const counts: Record<WuXingType, number> = {
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0,
  };

  const pillars: Array<keyof BaZiData> = ['year', 'month', 'day', 'hour'];

  pillars.forEach((pillar) => {
    const ganWuXing = baZi[pillar].ganWuXing as WuXingType;
    const zhiWuXing = baZi[pillar].zhiWuXing as WuXingType;
    counts[ganWuXing] += GAN_WEIGHT;
    counts[zhiWuXing] += ZHI_WEIGHT;
  });

  const total = Object.values(counts).reduce((sum, val) => sum + val, 0);

  let strongest: WuXingType = 'wood';
  let weakest: WuXingType = 'wood';
  let maxCount = -1;
  let minCount = Infinity;

  (Object.keys(counts) as WuXingType[]).forEach((key) => {
    if (counts[key] > maxCount) {
      maxCount = counts[key];
      strongest = key;
    }
    if (counts[key] < minCount) {
      minCount = counts[key];
      weakest = key;
    }
  });

  const dayMasterWuXing = baZi.day.ganWuXing as WuXingType;
  const dayMasterScore = counts[dayMasterWuXing];
  const averageScore = total / 5;

  let xiYongShen: string[] = [];
  let jiShen: string[] = [];

  if (dayMasterScore > averageScore * 1.3) {
    const shengZhe = getShengZhe(dayMasterWuXing);
    const tongZhe = getTongZhe(dayMasterWuXing);
    xiYongShen = [getKeZhe(dayMasterWuXing), getWoKeZhe(dayMasterWuXing)];
    jiShen = [tongZhe, shengZhe];
  } else if (dayMasterScore < averageScore * 0.7) {
    const shengZhe = getShengZhe(dayMasterWuXing);
    const tongZhe = getTongZhe(dayMasterWuXing);
    xiYongShen = [shengZhe, tongZhe];
    jiShen = [getKeZhe(dayMasterWuXing), getWoKeZhe(dayMasterWuXing)];
  } else {
    xiYongShen = [weakest];
    jiShen = [strongest];
  }

  return {
    wood: counts.wood,
    fire: counts.fire,
    earth: counts.earth,
    metal: counts.metal,
    water: counts.water,
    total,
    strongest: WU_XING_NAMES[strongest],
    weakest: WU_XING_NAMES[weakest],
    xiYongShen: xiYongShen.map((w) => WU_XING_NAMES[w]),
    jiShen: jiShen.map((w) => WU_XING_NAMES[w]),
  };
}

function getShengZhe(wx: WuXingType): WuXingType {
  const map: Record<WuXingType, WuXingType> = {
    wood: 'water',
    fire: 'wood',
    earth: 'fire',
    metal: 'earth',
    water: 'metal',
  };
  return map[wx];
}

function getTongZhe(wx: WuXingType): WuXingType {
  return wx;
}

function getKeZhe(wx: WuXingType): WuXingType {
  const map: Record<WuXingType, WuXingType> = {
    wood: 'metal',
    fire: 'water',
    earth: 'wood',
    metal: 'fire',
    water: 'earth',
  };
  return map[wx];
}

function getWoKeZhe(wx: WuXingType): WuXingType {
  const map: Record<WuXingType, WuXingType> = {
    wood: 'earth',
    fire: 'metal',
    earth: 'water',
    metal: 'wood',
    water: 'fire',
  };
  return map[wx];
}
