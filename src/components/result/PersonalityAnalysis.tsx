import { User } from 'lucide-react';

interface PersonalityAnalysisProps {
  personality: string[];
  dayMaster: string;
  dayMasterWuXing: string;
}

const wuXingMap: Record<string, string> = {
  wood: '木',
  fire: '火',
  earth: '土',
  metal: '金',
  water: '水',
};

export default function PersonalityAnalysis({
  personality,
  dayMaster,
  dayMasterWuXing,
}: PersonalityAnalysisProps) {
  return (
    <div className="card-ancient rounded-2xl p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-gold/20 flex items-center justify-center">
          <User className="w-6 h-6 text-rose-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gold text-shadow-gold font-serif-cn">
            性格分析
          </h2>
          <p className="text-rice-white/50 text-sm">
            日主{dayMaster}（{wuXingMap[dayMasterWuXing]}命）
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {personality.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-4 rounded-lg bg-ink-black/30 border border-gold/10 hover:border-gold/30 transition-colors"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-gold to-deep-red flex items-center justify-center text-ink-black font-bold text-sm">
              {index + 1}
            </div>
            <p className="text-rice-white/80 leading-relaxed pt-1">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
