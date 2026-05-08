import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Wrench, 
  Eye, 
  ArrowLeft,
  Loader2,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { 
  analyzeCar, 
  CarDetails, 
  InspectionResult, 
  RiskLevel, 
  Severity, 
  MaintenanceStatus 
} from './services/geminiService';

const FUEL_TYPES = ['Бензин', 'Дизель', 'Гібрид', 'Електро', 'Газ / LPG', 'PHEV'];
const BODY_TYPES = ['Седан', 'Хетчбек', 'Універсал', 'SUV / Кросовер', 'Мінівен', 'Купе', 'Пікап'];
const GEARBOX_TYPES = ['Автомат (AT)', 'Механіка (MT)', 'Варіатор (CVT)', 'Робот (DSG)', 'Робот (AMT)'];
const ENGINE_VOLUMES = ['до 1.4 л', '1.4 – 1.8 л', '1.9 – 2.4 л', '2.5 – 3.0 л', 'понад 3.0 л'];

const LOADING_MESSAGES = [
  'Аналізуємо характеристики...',
  'Шукаємо відомі проблеми моделі...',
  'Перевіряємо регламент ТО...',
  'Складаємо запитання до продавця...',
  'Формуємо фінальний звіт...'
];

export default function App() {
  const [step, setStep] = useState<'form' | 'loading' | 'results'>('form');
  const [details, setDetails] = useState<CarDetails>({
    make: '',
    model: '',
    year: 2018,
    mileage: 120,
    fuel: 'Бензин',
    body: 'Седан',
    transmission: 'Автомат (AT)',
    engine: '',
    country: '',
    extra: ''
  });
  const [result, setResult] = useState<InspectionResult | null>(null);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let interval: number;
    if (step === 'loading') {
      interval = window.setInterval(() => {
        setLoadingMsgIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [step]);

  const handleRunAnalysis = async () => {
    if (!details.make || !details.model || !details.year || !details.mileage) {
      alert('Будь ласка, заповніть основні поля: марка, модель, рік та пробіг.');
      return;
    }

    setStep('loading');
    setError(null);
    try {
      const data = await analyzeCar(details);
      setResult(data);
      setStep('results');
    } catch (err) {
      console.error(err);
      setError('Не вдалося виконати аналіз. Спробуйте ще раз пізніше.');
      setStep('form');
    }
  };

  const reset = () => {
    setStep('form');
    setResult(null);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-accent selection:text-black">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-6 sticky top-0 bg-black/80 backdrop-blur-md z-50">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-accent/40 rounded-full flex items-center justify-center relative overflow-hidden group">
              <Car className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-accent/5 blur-xl group-hover:bg-accent/10 transition-colors" />
            </div>
            <h1 className="font-serif text-2xl tracking-[0.1em] text-white">
              Auto<span className="text-accent">Check</span>
            </h1>
          </div>
          <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-mono">
            AI · Premium Edition
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-10"
            >
              <div className="mb-10">
                <p className="text-accent text-[10px] tracking-[0.3em] uppercase mb-3">Вторинний ринок · Аналіз</p>
                <h2 className="font-serif text-4xl leading-tight mb-4 text-white">
                  Перевірте авто перш ніж <i className="text-accent-light">купити</i>
                </h2>
                <p className="text-white/50 text-sm leading-relaxed max-w-sm font-mono">
                  Введіть характеристики — AI проаналізує типові поломки, підготує запитання та чек-лист.
                </p>
              </div>

              {error && (
                <div className="mb-8 p-4 bg-red-950/30 border border-red-900/50 rounded-sm text-red-400 text-xs font-mono">
                  {error}
                </div>
              )}

              {/* Form Sections */}
              <div className="space-y-8">
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-accent-dim">Автомобіль</p>
                    <div className="h-[1px] flex-1 bg-white/10" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Марка</label>
                      <input 
                        type="text" 
                        placeholder="Toyota" 
                        className="luxury-input" 
                        value={details.make}
                        onChange={e => setDetails({...details, make: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Модель</label>
                      <input 
                        type="text" 
                        placeholder="Camry" 
                        className="luxury-input"
                        value={details.model}
                        onChange={e => setDetails({...details, model: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Рік випуску</label>
                      <input 
                        type="number" 
                        placeholder="2018" 
                        className="luxury-input"
                        value={details.year}
                        onChange={e => setDetails({...details, year: parseInt(e.target.value) || 2018})}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Пробіг (тис. км)</label>
                      <input 
                        type="number" 
                        placeholder="120" 
                        className="luxury-input"
                        value={details.mileage}
                        onChange={e => setDetails({...details, mileage: parseInt(e.target.value) || 0})}
                      />
                    </div>
                  </div>
                </section>

                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-accent-dim">Тип пального</p>
                    <div className="h-[1px] flex-1 bg-white/10" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {FUEL_TYPES.map(f => (
                      <button
                        key={f}
                        onClick={() => setDetails({...details, fuel: f})}
                        className={`px-4 py-2 text-[11px] font-mono border rounded-none transition-all ${
                          details.fuel === f 
                            ? 'bg-accent-dim/20 border-accent text-accent-light' 
                            : 'bg-surface border-white/10 text-white/40 hover:border-white/30'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-accent-dim">Конфігурація</p>
                    <div className="h-[1px] flex-1 bg-white/10" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Кузов</label>
                      <select 
                        className="luxury-input appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22rgba(255,255,255,0.4)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_1rem_center] bg-no-repeat"
                        value={details.body}
                        onChange={e => setDetails({...details, body: e.target.value})}
                      >
                        {BODY_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Трансмісія</label>
                      <select 
                        className="luxury-input appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22rgba(255,255,255,0.4)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_1rem_center] bg-no-repeat"
                        value={details.transmission}
                        onChange={e => setDetails({...details, transmission: e.target.value})}
                      >
                        {GEARBOX_TYPES.map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Об'єм двигуна</label>
                    <input 
                      type="text"
                      className="luxury-input"
                      placeholder="Наприклад: 3.0 л або 250 кВт"
                      value={details.engine}
                      onChange={e => setDetails({...details, engine: e.target.value})}
                    />
                  </div>
                </section>

                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-accent-dim">Локація та умови</p>
                    <div className="h-[1px] flex-1 bg-white/10" />
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Країна експлуатації</label>
                      <input 
                        type="text" 
                        placeholder="Україна, Німеччина, США..." 
                        className="luxury-input"
                        value={details.country}
                        onChange={e => setDetails({...details, country: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-white/40 font-mono">Додаткові нотатки (власники, сервіс...)</label>
                      <textarea 
                        rows={2}
                        placeholder="Наприклад: 1 власник, оригінальний пробіг..." 
                        className="luxury-input resize-none"
                        value={details.extra}
                        onChange={e => setDetails({...details, extra: e.target.value})}
                      />
                    </div>
                  </div>
                </section>

                <div className="pt-6">
                  <button onClick={handleRunAnalysis} className="luxury-button group relative overflow-hidden">
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Аналізувати <Search className="w-5 h-5" />
                    </span>
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </button>
                  <p className="text-center text-[10px] text-white/30 uppercase tracking-widest mt-4">
                    Аналіз займає 10 – 20 секунд
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-32 text-center"
            >
              <div className="relative mb-12 inline-block">
                <Loader2 className="w-16 h-16 text-accent animate-spin stroke-[1px]" />
                <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full" />
              </div>
              <h3 className="font-serif text-3xl text-white mb-3">
                {details.make} {details.model}
              </h3>
              <p className="text-accent text-[11px] tracking-[0.15em] uppercase min-h-[1.5em] mb-12">
                {LOADING_MESSAGES[loadingMsgIndex]}
              </p>
              <div className="flex justify-center gap-2">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                    className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_rgba(0,255,204,0.6)]"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {step === 'results' && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10"
            >
              <header className="mb-10 text-center relative">
                <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase mb-4">Звіт AI-експерта</p>
                <h2 className="font-serif text-4xl text-white mb-2">{details.make} {details.model}</h2>
                <p className="text-neutral-500 text-[11px] font-mono tracking-wider">
                  {details.year} р. · {details.mileage} тис. км · {details.fuel} {details.country && `· ${details.country}`}
                </p>

                <div className="mt-8 mb-6 inline-flex flex-col items-center">
                  <div className={`px-5 py-2.5 rounded-sm border flex items-center gap-3 transition-all ${
                    result.riskLevel === RiskLevel.LOW ? 'bg-green-950/20 border-green-800/50 text-green-400' :
                    result.riskLevel === RiskLevel.MID ? 'bg-amber-950/20 border-amber-800/50 text-amber-500' :
                    'bg-red-950/20 border-red-800/50 text-red-500'
                  }`}>
                    <div className={`w-2 h-2 rounded-full animate-pulse ${
                      result.riskLevel === RiskLevel.LOW ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' :
                      result.riskLevel === RiskLevel.MID ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' :
                      'bg-red-500 shadow-[0_0_8px_#ef4444]'
                    }`} />
                    <span className="text-[11px] tracking-[0.2em] uppercase font-mono">
                      {result.riskLevel === RiskLevel.LOW ? 'Низький ризик' :
                       result.riskLevel === RiskLevel.MID ? 'Середній ризик' :
                       'Високий ризик'}
                    </span>
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-white/60 text-center max-w-sm">
                    {result.riskSummary}
                  </p>
                </div>
                
                <div className="flex justify-center select-none py-4 text-white/10 tracking-[0.5em]">···</div>
              </header>

              <div className="space-y-6">
                {/* Problems */}
                <div className="luxury-card">
                  <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-accent-dim">01</span>
                      <h4 className="font-serif text-lg">Відомі проблеми (досвід)</h4>
                    </div>
                    <AlertTriangle className="w-4 h-4 text-accent-dim opacity-50" />
                  </div>
                  <div className="divide-y divide-white/5">
                    {result.knownProblems.map((p, i) => (
                      <div key={i} className="p-5 flex gap-4">
                        <div className={`w-0.5 h-auto rounded-full shrink-0 ${
                          p.severity === Severity.HIGH ? 'bg-red-500' :
                          p.severity === Severity.MID ? 'bg-amber-500' :
                          'bg-green-500'
                        }`} />
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-white">{p.title}</p>
                          <p className="text-xs text-white/40 leading-relaxed">{p.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Questions */}
                <div className="luxury-card">
                  <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-accent-dim">02</span>
                      <h4 className="font-serif text-lg">Запитання до продавця</h4>
                    </div>
                    <HelpCircle className="w-4 h-4 text-accent-dim opacity-50" />
                  </div>
                  <div className="divide-y divide-white/5">
                    {result.sellerQuestions.map((q, i) => (
                      <div key={i} className="p-5 flex gap-4 items-start group">
                        <span className="text-[10px] font-mono text-gold-dim mt-1">0{i+1}</span>
                        <p className="text-sm text-white/70 leading-relaxed group-hover:text-white transition-colors">
                          {q}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Maintenance */}
                <div className="luxury-card">
                  <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-accent-dim">03</span>
                      <h4 className="font-serif text-lg">Регламент ТО: що на черзі</h4>
                    </div>
                    <Wrench className="w-4 h-4 text-accent-dim opacity-50" />
                  </div>
                  <div className="divide-y divide-white/5">
                    {result.maintenanceCheck.map((m, i) => (
                      <div key={i} className="p-5 space-y-3">
                        <div className="flex items-center justify-between gap-4">
                          <p className="text-sm text-white/80">{m.item}</p>
                          <span className={`px-2 py-0.5 rounded-[1px] text-[9px] uppercase tracking-wider border shrink-0 ${
                            m.status === MaintenanceStatus.OVERDUE ? 'bg-red-500/10 border-red-500 text-red-500' :
                            m.status === MaintenanceStatus.SOON ? 'bg-amber-500/10 border-amber-800 text-amber-500' :
                            'bg-green-500/10 border-green-800 text-green-500'
                          }`}>
                            {m.status === MaintenanceStatus.OVERDUE ? 'Прострочено' :
                             m.status === MaintenanceStatus.SOON ? 'Незабаром' :
                             'Норма'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[9px] font-mono text-white/30 uppercase tracking-widest">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Регламент: {m.frequency}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Oil Recommendations */}
                <div className="luxury-card">
                  <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-accent-dim">04</span>
                      <h4 className="font-serif text-lg">Мастила та рідини (Best Practices)</h4>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-accent-dim opacity-50" />
                  </div>
                  <div className="divide-y divide-white/5">
                    {result.oilRecommendations.map((o, i) => (
                      <div key={i} className="p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-white">{o.unit}</p>
                          <span className="text-[10px] text-accent font-mono">{o.frequency}</span>
                        </div>
                        <p className="text-xs text-white/40 leading-relaxed italic">
                          " {o.recommendation} "
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inspection */}
                <div className="luxury-card">
                  <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-accent-dim">05</span>
                      <h4 className="font-serif text-lg">Фізичний огляд авто</h4>
                    </div>
                    <Eye className="w-4 h-4 text-accent-dim opacity-50" />
                  </div>
                  <ul className="divide-y divide-white/5 mb-0">
                    {result.inspectionPoints.map((p, i) => (
                      <li key={i} className="p-5 flex gap-4 items-start">
                        <ChevronRight className="w-3 h-3 text-accent-dim mt-1 shrink-0" />
                        <span className="text-xs text-white/50 leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-12 space-y-4">
                <button 
                  onClick={reset}
                  className="w-full py-4 border border-white/10 rounded-none text-white/40 text-[11px] font-mono tracking-widest uppercase hover:border-accent/40 hover:text-white transition-all flex items-center justify-center gap-3"
                >
                  <ArrowLeft className="w-4 h-4" /> Перевірити інше авто
                </button>
                <div className="flex items-center justify-center gap-2 opacity-20">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[9px] uppercase tracking-[0.2em]">Verified by AI-AutoExperts</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Footer Branding */}
      <footer className="mt-10 py-10 opacity-30 text-center select-none">
        <div className="font-serif text-xl tracking-[0.3em] uppercase">MANSORY</div>
        <div className="text-[8px] tracking-[1em] mt-2 uppercase">GENEVA PRO EDITION</div>
      </footer>
    </div>
  );
}
