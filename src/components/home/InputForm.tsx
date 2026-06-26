import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { BirthInfo } from '@/types';
import { Calendar, Clock, User } from 'lucide-react';

interface InputFormProps {
  onSubmit?: (info: BirthInfo) => void;
}

export default function InputForm({ onSubmit }: InputFormProps) {
  const navigate = useNavigate();
  const [year, setYear] = useState(1990);
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);
  const [hour, setHour] = useState(12);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isLoading, setIsLoading] = useState(false);

  const years = Array.from({ length: 120 }, (_, i) => 2024 - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getDaysInMonth = (y: number, m: number) => {
    return new Date(y, m, 0).getDate();
  };

  const days = Array.from({ length: getDaysInMonth(year, month) }, (_, i) => i + 1);

  const handleMonthChange = (m: number) => {
    setMonth(m);
    const maxDay = getDaysInMonth(year, m);
    if (day > maxDay) {
      setDay(maxDay);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const birthInfo: BirthInfo = { year, month, day, hour, gender };
    
    if (onSubmit) {
      onSubmit(birthInfo);
    }
    
    setTimeout(() => {
      navigate('/result', { state: { birthInfo } });
      setIsLoading(false);
    }, 800);
  };

  const hourOptions = hours.map((h) => ({
    value: h,
    label: `${h.toString().padStart(2, '0')}:00 - ${h.toString().padStart(2, '0')}:59`,
  }));

  return (
    <section id="form-section" className="py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gold text-shadow-gold mb-4 font-serif-cn">
            输入生辰八字
          </h2>
          <p className="text-rice-white/60">
            请填写您的出生信息，我们将为您推算专属命理
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="card-ancient rounded-2xl p-8 md:p-10 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="space-y-8">
            <div>
              <label className="flex items-center gap-2 text-gold font-medium mb-3">
                <Calendar className="w-5 h-5" />
                出生日期
              </label>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <select
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-lg bg-ink-black/50 border border-gold/30 text-rice-white focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y} 年
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={month}
                    onChange={(e) => handleMonthChange(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-lg bg-ink-black/50 border border-gold/30 text-rice-white focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                  >
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m} 月
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={day}
                    onChange={(e) => setDay(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-lg bg-ink-black/50 border border-gold/30 text-rice-white focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                  >
                    {days.map((d) => (
                      <option key={d} value={d}>
                        {d} 日
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gold font-medium mb-3">
                <Clock className="w-5 h-5" />
                出生时辰
              </label>
              <select
                value={hour}
                onChange={(e) => setHour(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-lg bg-ink-black/50 border border-gold/30 text-rice-white focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
              >
                {hourOptions.map((h) => (
                  <option key={h.value} value={h.value}>
                    {h.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-rice-white/40 mt-2">
                提示：子时为 23:00-00:59，丑时为 01:00-02:59，以此类推
              </p>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gold font-medium mb-3">
                <User className="w-5 h-5" />
                性别
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-3 px-6 rounded-lg font-medium transition-all ${
                    gender === 'male'
                      ? 'bg-gold text-ink-black shadow-lg shadow-gold/30'
                      : 'bg-ink-black/50 border border-gold/30 text-rice-white hover:border-gold/60'
                  }`}
                >
                  男
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-3 px-6 rounded-lg font-medium transition-all ${
                    gender === 'female'
                      ? 'bg-gold text-ink-black shadow-lg shadow-gold/30'
                      : 'bg-ink-black/50 border border-gold/30 text-rice-white hover:border-gold/60'
                  }`}
                >
                  女
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl btn-gold text-lg font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  推演中...
                </>
              ) : (
                <>
                  ✦ 开始算命 ✦
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
