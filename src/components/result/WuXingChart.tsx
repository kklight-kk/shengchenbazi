import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import type { WuXingAnalysis } from '@/types';
import { WU_XING_COLORS, WU_XING_NAMES } from '@/data/ganZhi';

interface WuXingChartProps {
  wuXing: WuXingAnalysis;
}

export default function WuXingChart({ wuXing }: WuXingChartProps) {
  const radarData = [
    { subject: '木', A: wuXing.wood, fullMark: 15 },
    { subject: '火', A: wuXing.fire, fullMark: 15 },
    { subject: '土', A: wuXing.earth, fullMark: 15 },
    { subject: '金', A: wuXing.metal, fullMark: 15 },
    { subject: '水', A: wuXing.water, fullMark: 15 },
  ];

  const barData = [
    { name: '木', value: wuXing.wood, key: 'wood' },
    { name: '火', value: wuXing.fire, key: 'fire' },
    { name: '土', value: wuXing.earth, key: 'earth' },
    { name: '金', value: wuXing.metal, key: 'metal' },
    { name: '水', value: wuXing.water, key: 'water' },
  ];

  const getWuXingColor = (key: string) => WU_XING_COLORS[key];

  return (
    <div className="card-ancient rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-gold text-shadow-gold mb-8 text-center font-serif-cn">
        ✦ 五行分析 ✦
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <h3 className="text-center text-rice-white/80 mb-4 font-serif-cn">
            五行分布
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#D4AF3733" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#FDF5E6', fontSize: 14 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 15]}
                  tick={false}
                  axisLine={false}
                />
                <Radar
                  name="五行"
                  dataKey="A"
                  stroke="#D4AF37"
                  fill="#D4AF37"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 className="text-center text-rice-white/80 mb-4 font-serif-cn">
            五行得分
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={30}
                  tick={{ fill: '#FDF5E6', fontSize: 14 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a0a0a',
                    border: '1px solid #D4AF37',
                    borderRadius: '8px',
                    color: '#FDF5E6',
                  }}
                  formatter={(value: number) => [`${value} 分`, '得分']}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {barData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getWuXingColor(entry.key)}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 rounded-lg bg-ink-black/30 border border-gold/10">
          <div className="text-rice-white/50 text-sm mb-1">最旺五行</div>
          <div
            className="text-2xl font-bold font-serif-cn"
            style={{ color: WU_XING_COLORS[Object.keys(WU_XING_NAMES).find(k => WU_XING_NAMES[k] === wuXing.strongest) || 'wood'] }}
          >
            {wuXing.strongest}
          </div>
        </div>
        <div className="text-center p-4 rounded-lg bg-ink-black/30 border border-gold/10">
          <div className="text-rice-white/50 text-sm mb-1">最弱五行</div>
          <div
            className="text-2xl font-bold font-serif-cn"
            style={{ color: WU_XING_COLORS[Object.keys(WU_XING_NAMES).find(k => WU_XING_NAMES[k] === wuXing.weakest) || 'wood'] }}
          >
            {wuXing.weakest}
          </div>
        </div>
        <div className="text-center p-4 rounded-lg bg-ink-black/30 border border-gold/10">
          <div className="text-rice-white/50 text-sm mb-1">喜用神</div>
          <div className="text-jade-green text-lg font-bold font-serif-cn">
            {wuXing.xiYongShen.join('、')}
          </div>
        </div>
        <div className="text-center p-4 rounded-lg bg-ink-black/30 border border-gold/10">
          <div className="text-rice-white/50 text-sm mb-1">忌神</div>
          <div className="text-vermilion text-lg font-bold font-serif-cn">
            {wuXing.jiShen.join('、')}
          </div>
        </div>
      </div>

      <div className="p-4 rounded-lg bg-deep-red/20 border border-deep-red/30">
        <p className="text-rice-white/70 text-sm leading-relaxed">
          <span className="text-gold font-medium">命理建议：</span>
          您的八字中{wuXing.strongest}最旺，{wuXing.weakest}偏弱。
          建议在日常生活中多使用{wuXing.xiYongShen.join('、')}相关的元素来平衡五行，
          尽量避开{wuXing.jiShen.join('、')}相关的事物。
        </p>
      </div>
    </div>
  );
}
