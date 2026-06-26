import { Briefcase, Coins, Heart, Activity } from 'lucide-react';
import { useState } from 'react';

interface FortuneOverviewProps {
  career: string;
  wealth: string;
  love: string;
  health: string;
}

const fortuneItems = [
  {
    key: 'career',
    icon: Briefcase,
    title: '事业运势',
    color: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-blue-400',
    borderColor: 'hover:border-blue-400/50',
  },
  {
    key: 'wealth',
    icon: Coins,
    title: '财运',
    color: 'from-yellow-500/20 to-amber-500/20',
    iconColor: 'text-yellow-400',
    borderColor: 'hover:border-yellow-400/50',
  },
  {
    key: 'love',
    icon: Heart,
    title: '感情运势',
    color: 'from-rose-500/20 to-pink-500/20',
    iconColor: 'text-rose-400',
    borderColor: 'hover:border-rose-400/50',
  },
  {
    key: 'health',
    icon: Activity,
    title: '健康运势',
    color: 'from-emerald-500/20 to-green-500/20',
    iconColor: 'text-emerald-400',
    borderColor: 'hover:border-emerald-400/50',
  },
];

export default function FortuneOverview({
  career,
  wealth,
  love,
  health,
}: FortuneOverviewProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const contentMap: Record<string, string> = {
    career,
    wealth,
    love,
    health,
  };

  return (
    <div className="card-ancient rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-gold text-shadow-gold mb-8 text-center font-serif-cn">
        ☆ 运势总览 ☆
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fortuneItems.map((item) => {
          const isExpanded = expanded === item.key;
          return (
            <div
              key={item.key}
              className={`rounded-xl overflow-hidden border border-gold/10 transition-all duration-300 ${item.borderColor} cursor-pointer`}
              onClick={() => setExpanded(isExpanded ? null : item.key)}
            >
              <div
                className={`p-5 bg-gradient-to-r ${item.color}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-lg bg-ink-black/30 flex items-center justify-center ${item.iconColor}`}
                  >
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-rice-white font-serif-cn">
                      {item.title}
                    </h3>
                  </div>
                  <svg
                    className={`w-5 h-5 text-rice-white/50 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-5 bg-ink-black/30">
                  <p className="text-rice-white/70 leading-relaxed text-sm">
                    {contentMap[item.key]}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-center text-rice-white/40 text-xs mt-6">
        点击卡片查看详细解读
      </p>
    </div>
  );
}
