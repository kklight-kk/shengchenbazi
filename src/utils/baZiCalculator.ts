import { TIAN_GAN, DI_ZHI } from '../data/ganZhi';
import type { BaZiData, GanZhi, BirthInfo } from '../types';

function getYearGanZhi(year: number): GanZhi {
  const ganIndex = (year - 4) % 10;
  const zhiIndex = (year - 4) % 12;
  return {
    gan: TIAN_GAN[ganIndex < 0 ? ganIndex + 10 : ganIndex].name,
    zhi: DI_ZHI[zhiIndex < 0 ? zhiIndex + 12 : zhiIndex].name,
    ganWuXing: TIAN_GAN[ganIndex < 0 ? ganIndex + 10 : ganIndex].wuxing,
    zhiWuXing: DI_ZHI[zhiIndex < 0 ? zhiIndex + 12 : zhiIndex].wuxing,
  };
}

function getDayGanZhi(year: number, month: number, day: number): GanZhi {
  const baseDate = new Date(1900, 0, 31);
  const targetDate = new Date(year, month - 1, day);
  const daysDiff = Math.floor(
    (targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const ganIndex = (daysDiff + 9) % 10;
  const zhiIndex = (daysDiff + 1) % 12;
  return {
    gan: TIAN_GAN[ganIndex].name,
    zhi: DI_ZHI[zhiIndex].name,
    ganWuXing: TIAN_GAN[ganIndex].wuxing,
    zhiWuXing: DI_ZHI[zhiIndex].wuxing,
  };
}

function getHourGanZhi(dayGan: string, hour: number): GanZhi {
  const dayGanIndex = TIAN_GAN.findIndex((g) => g.name === dayGan);
  const hourZhiIndex = Math.floor((hour + 1) / 2) % 12;
  const hourGanIndex = (dayGanIndex * 2 + hourZhiIndex) % 10;
  return {
    gan: TIAN_GAN[hourGanIndex].name,
    zhi: DI_ZHI[hourZhiIndex].name,
    ganWuXing: TIAN_GAN[hourGanIndex].wuxing,
    zhiWuXing: DI_ZHI[hourZhiIndex].wuxing,
  };
}

function getMonthGanZhi(year: number, month: number, dayGan: string): GanZhi {
  const yearGan = getYearGanZhi(year).gan;
  const yearGanIndex = TIAN_GAN.findIndex((g) => g.name === yearGan);
  const monthZhiIndex = (month + 1) % 12;
  const monthGanIndex = ((yearGanIndex % 5) * 2 + month + 1) % 10;
  return {
    gan: TIAN_GAN[monthGanIndex].name,
    zhi: DI_ZHI[monthZhiIndex].name,
    ganWuXing: TIAN_GAN[monthGanIndex].wuxing,
    zhiWuXing: DI_ZHI[monthZhiIndex].wuxing,
  };
}

export function calculateBaZi(birthInfo: BirthInfo): BaZiData {
  const { year, month, day, hour } = birthInfo;

  const yearGanZhi = getYearGanZhi(year);
  const monthGanZhi = getMonthGanZhi(year, month, '');
  const dayGanZhi = getDayGanZhi(year, month, day);
  const hourGanZhi = getHourGanZhi(dayGanZhi.gan, hour);

  return {
    year: yearGanZhi,
    month: monthGanZhi,
    day: dayGanZhi,
    hour: hourGanZhi,
  };
}

export function getDayMaster(baZi: BaZiData): string {
  return baZi.day.gan;
}

export function getDayMasterWuXing(baZi: BaZiData): string {
  return baZi.day.ganWuXing;
}
