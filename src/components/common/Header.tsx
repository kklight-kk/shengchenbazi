import { Sparkles } from 'lucide-react';

interface HeaderProps {
  showBack?: boolean;
  onBack?: () => void;
}

export default function Header({ showBack, onBack }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink-black/80 backdrop-blur-md border-b border-gold/20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showBack && (
            <button
              onClick={onBack}
              className="mr-2 p-2 rounded-full hover:bg-gold/10 transition-colors"
            >
              <svg
                className="w-5 h-5 text-gold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}
          <Sparkles className="w-6 h-6 text-gold" />
          <h1 className="text-xl font-bold text-gold text-shadow-gold font-serif-cn">
            玄机八字
          </h1>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-rice-white/70">
          <a href="/" className="hover:text-gold transition-colors">
            首页
          </a>
          <a href="#features" className="hover:text-gold transition-colors">
            功能
          </a>
          <a href="#about" className="hover:text-gold transition-colors">
            关于
          </a>
        </nav>
      </div>
    </header>
  );
}
