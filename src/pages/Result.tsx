import { useLocation, useNavigate } from 'react-router-dom';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import BaZiChart from '@/components/result/BaZiChart';
import WuXingChart from '@/components/result/WuXingChart';
import PersonalityAnalysis from '@/components/result/PersonalityAnalysis';
import FortuneOverview from '@/components/result/FortuneOverview';
import { generateDestinyReport } from '@/utils/destinyInterpretation';
import { getDayMaster, getDayMasterWuXing } from '@/utils/baZiCalculator';
import type { BirthInfo, DestinyReport } from '@/types';
import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [report, setReport] = useState<DestinyReport | null>(null);
  const [birthInfo, setBirthInfo] = useState<BirthInfo | null>(null);

  useEffect(() => {
    const state = location.state as { birthInfo?: BirthInfo };
    if (state?.birthInfo) {
      setBirthInfo(state.birthInfo);
      const destinyReport = generateDestinyReport(state.birthInfo);
      setReport(destinyReport);
    } else {
      navigate('/');
    }
  }, [location.state, navigate]);

  const handleBack = () => {
    navigate('/');
  };

  const handleRecalculate = () => {
    navigate('/');
  };

  if (!report || !birthInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-gold border-t-transparent rounded-full" />
      </div>
    );
  }

  const dayMaster = getDayMaster(report.baZi);
  const dayMasterWuXing = getDayMasterWuXing(report.baZi);

  return (
    <div className="min-h-screen flex flex-col bg-pattern-traditional">
      <Header showBack onBack={handleBack} />

      <main className="flex-1 pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-gold text-shadow-gold mb-3 font-serif-cn">
              您的命理报告
            </h1>
            <p className="text-rice-white/60">
              {birthInfo.year}年{birthInfo.month}月{birthInfo.day}日{' '}
              {birthInfo.hour.toString().padStart(2, '0')}:00 ·{' '}
              {birthInfo.gender === 'male' ? '男命' : '女命'}
            </p>
          </div>

          <div className="space-y-8">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <BaZiChart baZi={report.baZi} />
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <WuXingChart wuXing={report.wuXing} />
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <PersonalityAnalysis
                personality={report.personality}
                dayMaster={dayMaster}
                dayMasterWuXing={dayMasterWuXing}
              />
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <FortuneOverview
                career={report.career}
                wealth={report.wealth}
                love={report.love}
                health={report.health}
              />
            </div>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
              style={{ animationDelay: '0.5s' }}
            >
              <button
                onClick={handleRecalculate}
                className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-ink-black/50 border border-gold/30 text-gold hover:border-gold hover:bg-gold/10 transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                重新测算
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
