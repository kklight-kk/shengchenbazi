export default function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-pattern-traditional pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-deep-red/20 blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-gold/10 blur-3xl animate-float"
          style={{ animationDelay: '2s' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-[500px] h-[500px] border border-gold/5 rounded-full animate-spin-slow opacity-30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-gold/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-gold/15 rounded-full animate-spin-slow" style={{ animationDuration: '10s' }} />
        </div>
      </div>

      <div className="relative z-10 text-center px-4 animate-fade-in">
        <div className="mb-6">
          <span className="inline-block px-4 py-1 rounded-full border border-gold/30 text-gold text-sm mb-6">
            ☯ 传承千年命理智慧 ☯
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif-cn">
          <span className="text-gold text-shadow-gold">生辰八字</span>
          <br />
          <span className="text-rice-white text-shadow-deep">精准测算</span>
        </h1>
        
        <p className="text-lg md:text-xl text-rice-white/70 max-w-2xl mx-auto mb-10 font-serif-cn">
          输入您的出生年月日时，即刻获得专属命理分析
          <br />
          探索五行奥秘，解读人生运势
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-rice-white/60">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-jade-green" />
            八字排盘
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold" />
            五行分析
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-vermilion" />
            运势解读
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            性格分析
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-gold/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
