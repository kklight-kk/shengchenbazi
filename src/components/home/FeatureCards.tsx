import { Compass, TrendingUp, Heart, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Compass,
    title: '八字排盘',
    description: '精准推算年柱、月柱、日柱、时柱，完整呈现您的生辰八字命盘。',
    color: 'text-emerald-400',
  },
  {
    icon: TrendingUp,
    title: '五行分析',
    description: '深度剖析金木水火土五行强弱，找出您的喜用神与忌神。',
    color: 'text-gold',
  },
  {
    icon: Heart,
    title: '性格解读',
    description: '基于日主天干，揭示您的性格特质与潜在天赋。',
    color: 'text-rose-400',
  },
  {
    icon: Sparkles,
    title: '运势总览',
    description: '事业、财运、感情、健康四大运势全面解析。',
    color: 'text-blue-400',
  },
];

export default function FeatureCards() {
  return (
    <section id="features" className="py-20 px-4 bg-pattern-traditional">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gold text-shadow-gold mb-4 font-serif-cn">
            核心功能
          </h2>
          <p className="text-rice-white/60 max-w-xl mx-auto">
            传承千年命理智慧，结合现代科技，为您提供专业的八字测算服务
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-ancient rounded-xl p-6 hover:border-gold/60 transition-all duration-300 hover:transform hover:-translate-y-1 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br from-gold/20 to-deep-red/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${feature.color}`}
              >
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-rice-white mb-3 font-serif-cn">
                {feature.title}
              </h3>
              <p className="text-rice-white/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
