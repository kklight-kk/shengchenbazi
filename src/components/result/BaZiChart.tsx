import type { BaZiData, GanZhi } from '@/types';
import { WU_XING_COLORS } from '@/data/ganZhi';

interface BaZiChartProps {
  baZi: BaZiData;
}

const pillars = [
  { key: 'year', label: '年柱' },
  { key: 'month', label: '月柱' },
  { key: 'day', label: '日柱' },
  { key: 'hour', label: '时柱' },
];

export default function BaZiChart({ baZi }: BaZiChartProps) {
  return (
    <div className="card-ancient rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-gold text-shadow-gold mb-8 text-center font-serif-cn">
        ☯ 八字排盘 ☯
      </h2>

      <div className="grid grid-cols-4 gap-3 md:gap-6">
        {pillars.map((pillar) => {
          const data = baZi[pillar.key as keyof BaZiData] as GanZhi;
          const ganColor = WU_XING_COLORS[data.ganWuXing];
          const zhiColor = WU_XING_COLORS[data.zhiWuXing];

          return (
            <div key={pillar.key} className="text-center">
              <div className="text-sm text-rice-white/50 mb-3 font-serif-cn">
                {pillar.label}
              </div>
              
              <div
                className="aspect-[3/4] rounded-xl flex flex-col items-center justify-center mb-3 relative overflow-hidden"
                style={{
                  background: `linear-gradient(180deg, ${ganColor}22 0%, ${zhiColor}22 100%)`,
                  border: `1px solid ${ganColor}66`,
                }}
              >
                <div
                  className="text-3xl md:text-5xl font-bold mb-2 font-serif-cn"
                  style={{ color: ganColor, textShadow: `0 0 20px ${ganColor}66` }}
                >
                  {data.gan}
                </div>
                <div
                  className="text-3xl md:text-5xl font-bold font-serif-cn"
                  style={{ color: zhiColor, textShadow: `0 0 20px ${zhiColor}66` }}
                >
                  {data.zhi}
                </div>
              </div>
              
              <div className="text-xs text-rice-white/40 space-y-1">
                <div style={{ color: ganColor }}>
                  {{ wood: '木', fire: '火', earth: '土', metal: '金', water: '水' }[data.ganWuXing]}
                </div>
                <div style={{ color: zhiColor }}>
                  {{ wood: '木', fire: '火', earth: '土', metal: '金', water: '水' }[data.zhiWuXing]}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-gold/20">
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-rice-white/60">日主：</span>
            <span
              className="font-bold text-lg font-serif-cn"
              style={{ color: WU_XING_COLORS[baZi.day.ganWuXing] }}
            >
              {baZi.day.gan}
              <span className="text-sm ml-1">
                ({{ wood: '木', fire: '火', earth: '土', metal: '金', water: '水' }[baZi.day.ganWuXing]})
              </span>
            </span>
          </div>
        </div>
        <p className="text-center text-rice-white/40 text-xs mt-3">
          日柱天干代表命主本人，是八字分析的核心
        </p>
      </div>
    </div>
  );
}
