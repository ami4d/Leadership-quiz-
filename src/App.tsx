import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  Trophy, 
  Users, 
  Zap, 
  Coffee, 
  ShieldCheck,
  BrainCircuit,
  LayoutDashboard
} from 'lucide-react';
import { QUESTIONS, RESULTS } from './data/quiz';
import { LeadershipStyle } from './types';

export default function App() {
  const [phase, setPhase] = useState<'welcome' | 'quiz' | 'result'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<LeadershipStyle, number>>({
    autocratic: 0,
    democratic: 0,
    transformational: 0,
    'laissez-faire': 0,
    servant: 0
  });

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  const handleAnswer = (style: LeadershipStyle) => {
    setScores(prev => ({
      ...prev,
      [style]: prev[style] + 1
    }));

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setPhase('result');
    }
  };

  const getResult = useMemo(() => {
    let maxScore = -1;
    let winner: LeadershipStyle = 'democratic';

    (Object.entries(scores) as [LeadershipStyle, number][]).forEach(([style, score]) => {
      if (score > maxScore) {
        maxScore = score;
        winner = style;
      }
    });

    return RESULTS[winner];
  }, [scores]);

  const restartQuiz = () => {
    setPhase('welcome');
    setCurrentQuestionIndex(0);
    setScores({
      autocratic: 0,
      democratic: 0,
      transformational: 0,
      'laissez-faire': 0,
      servant: 0
    });
  };

  const getIconForStyle = (styleId: string) => {
    switch (styleId) {
      case 'autocratic': return <ShieldCheck className="w-8 h-8" />;
      case 'democratic': return <Users className="w-8 h-8" />;
      case 'transformational': return <Zap className="w-8 h-8" />;
      case 'laissez-faire': return <Coffee className="w-8 h-8" />;
      case 'servant': return <BrainCircuit className="w-8 h-8" />;
      default: return <Trophy className="w-8 h-8" />;
    }
  };

  return (
    <div className="min-h-screen bg-bento-bg text-bento-text font-sans selection:bg-indigo-100">
      <main className="max-w-5xl mx-auto px-4 py-12 md:py-24">
        
        <AnimatePresence mode="wait">
          {phase === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center space-y-12 bg-bento-card p-12 md:p-24 rounded-[32px] border border-bento-border shadow-sm"
            >
              <div className="flex justify-center">
                <div className="bg-bento-accent p-6 rounded-3xl shadow-lg shadow-indigo-200">
                  <LayoutDashboard className="w-16 h-16 text-white" />
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-sm font-bold text-bento-sub uppercase tracking-[0.3em]">Foundation Analysis</h2>
                  <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-bento-text leading-none">
                    LEADERSHIP<br/><span className="text-bento-accent">PROFILER</span>
                  </h1>
                </div>
                <p className="text-lg md:text-xl text-bento-sub max-w-xl mx-auto leading-relaxed font-medium">
                  Identify your core behavioral patterns and organizational impact through our proprietary 10-point assessment.
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  id="btn-start"
                  onClick={() => setPhase('quiz')}
                  className="group relative flex items-center gap-4 bg-bento-text text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200 cursor-pointer"
                >
                  Start Assessment
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-5 gap-6 pt-12 opacity-30">
                {Object.values(RESULTS).map((res) => (
                  <div key={res.id} className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                      {getIconForStyle(res.id)}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto space-y-12"
            >
              <div className="bg-bento-card p-10 md:p-16 rounded-[32px] border border-bento-border shadow-md space-y-12">
                {/* Progress Bar */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-bento-text">Question {currentQuestionIndex + 1}</p>
                      <p className="text-sm font-bold text-bento-sub uppercase tracking-widest">Assessment in progress</p>
                    </div>
                    <span className="text-lg font-black text-bento-accent">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-bento-accent"
                    />
                  </div>
                </div>

                {/* Question */}
                <div className="space-y-10">
                  <h2 className="text-3xl md:text-4xl font-extrabold leading-[1.1] text-bento-text tracking-tight">
                    {currentQuestion.text}
                  </h2>

                  <div className="grid gap-4">
                    {currentQuestion.answers.map((answer, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(answer.style)}
                        className="text-left w-full p-6 rounded-2xl border border-bento-border bg-slate-50 hover:bg-bento-card hover:border-bento-accent hover:shadow-lg hover:shadow-indigo-50 transition-all active:scale-[0.98] group cursor-pointer"
                      >
                        <div className="flex gap-5 items-center">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white border border-bento-border flex items-center justify-center group-hover:bg-bento-accent group-hover:border-bento-accent transition-colors shadow-sm">
                            <span className="text-sm font-black text-bento-sub group-hover:text-white">
                              {String.fromCharCode(65 + idx)}
                            </span>
                          </div>
                          <span className="text-xl text-bento-text font-bold leading-tight">
                            {answer.text}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {phase === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="text-sm font-bold text-bento-sub uppercase tracking-[0.2em]">Quiz Analysis Complete</h1>
                  <p className="text-4xl font-extrabold tracking-tight">Your Leadership Profile</p>
                </div>
                <div className="text-right text-bento-sub font-mono text-sm tracking-wider">
                  PROFILE ID: #LD-9920
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-5 min-h-[600px]">
                {/* Primary Result Card */}
                <section className="col-span-1 md:col-span-2 md:row-span-2 bg-gradient-to-br from-indigo-500 to-indigo-700 p-10 rounded-[32px] text-white flex flex-col justify-center relative overflow-hidden shadow-xl shadow-indigo-100 border border-indigo-400/20">
                  <div className="space-y-2 relative z-10">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-80 mb-2">Primary Orientation</p>
                    <h2 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter">
                      {getResult.name.split(' ').map((word, i) => (
                        <span key={i}>{word}<br/></span>
                      ))}
                    </h2>
                    <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest mt-8">
                      Top {Math.floor(Math.random() * 15) + 5}% of evaluates
                    </div>
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                </section>

                {/* Illustration Card */}
                <section className="col-span-1 md:col-span-1 md:row-span-2 bg-white rounded-[32px] border border-bento-border overflow-hidden group shadow-sm">
                   <img
                    src={`https://picsum.photos/seed/${getResult.imageSeed}/800/1000`}
                    alt={getResult.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-110"
                  />
                </section>

                {/* Trait Cards */}
                {getResult.qualities.slice(0, 2).map((quality, i) => (
                  <section key={i} className="col-span-1 bg-white p-8 rounded-[32px] border border-bento-border shadow-sm flex flex-col justify-center gap-3 hover:border-bento-accent transition-colors">
                    <div className="p-3 bg-indigo-50 rounded-xl w-fit text-bento-accent">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-black text-bento-accent leading-none">{quality}</h3>
                      <p className="text-xs font-bold text-bento-sub uppercase tracking-wider">Defining Characteristic</p>
                    </div>
                  </section>
                ))}

                {/* Detailed Description Card */}
                <section className="col-span-1 md:col-span-3 bg-white p-10 rounded-[32px] border border-bento-border shadow-sm flex flex-col justify-center space-y-4">
                  <h3 className="text-xs font-bold text-bento-accent uppercase tracking-[0.3em]">Core Profile Analysis</h3>
                  <p className="text-xl md:text-2xl font-medium text-bento-text leading-relaxed italic">
                    {getResult.description}
                  </p>
                </section>

                {/* Retake Card */}
                <section 
                  onClick={restartQuiz}
                  className="col-span-1 bg-bento-text text-white p-8 rounded-[32px] shadow-lg flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-800 active:scale-95 transition-all group"
                >
                  <RotateCcw className="w-8 h-8 group-hover:rotate-[-45deg] transition-transform" />
                  <div className="text-center">
                    <p className="font-black text-lg">Retake Quiz</p>
                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">Reset Assessment</p>
                  </div>
                </section>

                {/* Expanded Analysis Section */}
                <section className="col-span-1 md:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div className="bg-white p-10 rounded-[32px] border border-bento-border shadow-sm space-y-6">
                    <h3 className="text-xs font-bold text-bento-accent uppercase tracking-[0.3em]">The Deep Dive</h3>
                    <p className="text-lg text-bento-sub leading-relaxed">
                      {getResult.longDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5">
                    <div className="bg-emerald-50 p-8 rounded-[32px] border border-emerald-100 space-y-4">
                      <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-[0.2em]">Key Strengths</h4>
                      <ul className="space-y-2">
                        {getResult.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-2 text-emerald-900 font-medium text-sm">
                            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-rose-50 p-8 rounded-[32px] border border-rose-100 space-y-4">
                      <h4 className="text-xs font-bold text-rose-600 uppercase tracking-[0.2em]">Growth Challenges</h4>
                      <ul className="space-y-2">
                        {getResult.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-2 text-rose-900 font-medium text-sm">
                            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-8 pointer-events-none opacity-20">
        <div className="flex justify-between items-end border-t border-bento-border pt-4">
          <div className="text-[10px] font-mono font-bold uppercase tracking-[0.3em]">LP-2024 // SYSTEM_ACTIVE</div>
          <div className="text-[10px] font-mono font-bold uppercase tracking-[0.3em]">STATUS: {phase === 'result' ? 'COMPLETED' : 'CALIBRATING'}</div>
        </div>
      </footer>
    </div>
  );
}
