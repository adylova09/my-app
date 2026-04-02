import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, CheckCircle, AlertCircle, Calendar, Clock, User, Phone, Loader2, Minus } from 'lucide-react';

const variants = {
  initial: { opacity: 0, x: 15 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -15 }
};

export const QuizModal = ({ onClose, t }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const q = t?.quiz || {};

  useEffect(() => {
    if (currentStep === 6) {
      const timer = setTimeout(() => setCurrentStep(7), 1800);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const Step1 = () => {
    const [selected, setSelected] = useState(null);
    const [hovered, setHovered] = useState(null);

    const handleSelect = (choice, nextStep) => {
      setSelected(choice);
      setTimeout(() => setCurrentStep(nextStep), 350);
    };

    const getCircleIcon = (id, iconType) => {
      if (selected === id) return iconType === 'check' ? <CheckCircle className="w-8 h-8 text-green-600" /> : <AlertCircle className="w-8 h-8 text-red-600" />;
      if (hovered === id) return iconType === 'check' ? <CheckCircle className="w-8 h-8 text-green-300" /> : <AlertCircle className="w-8 h-8 text-red-300" />;
      return <Minus className="w-8 h-8 text-gray-200 dark:text-zinc-700" />;
    };

    return (
      <motion.div key="st1" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
        <span className="text-green-700 font-bold text-sm uppercase tracking-wider">{q.badge}</span>
        <h2 className="text-4xl font-black mt-4 mb-14 text-gray-950 dark:text-white leading-tight" dangerouslySetInnerHTML={{ __html: q.q1 }} />
        <div className="space-y-6 max-w-xl mx-auto">
          <button onClick={() => handleSelect('yes', 3)} onMouseEnter={() => setHovered('yes')} onMouseLeave={() => setHovered(null)}
            className={`w-full flex items-center justify-between p-7 rounded-[2.5rem] border-2 transition-all text-left active:scale-[0.98] ${selected === 'yes' ? 'border-green-600 bg-green-50/50 dark:bg-green-900/10 shadow-xl shadow-green-900/10' : 'border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900'}`}>
            <div className="flex items-center gap-5">
              <CheckCircle className={`w-9 h-9 text-green-600 transition-all ${hovered === 'yes' || selected === 'yes' ? 'opacity-100 scale-110' : 'opacity-60'}`} />
              <span className={`text-2xl font-black ${selected === 'yes' ? 'text-green-950 dark:text-green-400' : 'text-gray-900 dark:text-gray-100'}`}>{q.yes}</span>
            </div>
            <div className="w-10 h-10 flex items-center justify-center">{getCircleIcon('yes', 'check')}</div>
          </button>
          <button onClick={() => handleSelect('no', 2)} onMouseEnter={() => setHovered('no')} onMouseLeave={() => setHovered(null)}
            className={`w-full flex items-center justify-between p-7 rounded-[2.5rem] border-2 transition-all text-left active:scale-[0.98] ${selected === 'no' ? 'border-red-600 bg-red-50/50 dark:bg-red-900/10 shadow-xl shadow-red-900/10' : 'border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900'}`}>
            <div className="flex items-center gap-5">
              <AlertCircle className={`w-9 h-9 text-red-600 transition-all ${hovered === 'no' || selected === 'no' ? 'opacity-100 scale-110' : 'opacity-60'}`} />
              <span className={`text-2xl font-black ${selected === 'no' ? 'text-red-950 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'}`}>{q.no}</span>
            </div>
            <div className="w-10 h-10 flex items-center justify-center">{getCircleIcon('no', 'alert')}</div>
          </button>
        </div>
      </motion.div>
    );
  };

  const Step2 = () => (
    <motion.div key="st2" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
      <h2 className="text-3xl font-black mb-10 text-gray-950 dark:text-white">{q.q2}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {(q.dirs || []).map((item) => (
          <button key={item} onClick={() => setCurrentStep(3)}
            className="p-6 rounded-2xl border-2 border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-700 dark:text-gray-300 font-bold text-lg active:scale-95 hover:border-green-500 transition-all">
            {item}
          </button>
        ))}
      </div>
    </motion.div>
  );

  const Step3 = () => {
    const icons = [<Clock className="w-12 h-12 text-green-600 mb-6" />, <Calendar className="w-12 h-12 text-green-600 mb-6" />, <AlertCircle className="w-12 h-12 text-green-600 mb-6" />];
    return (
      <motion.div key="st3" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
        <h2 className="text-4xl font-black mb-12 text-gray-950 dark:text-white">{q.q3}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {(q.times || []).map((text, i) => (
            <button key={i} onClick={() => setCurrentStep(4)}
              className="p-10 rounded-[2rem] border-2 border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-green-300 shadow-lg shadow-gray-100/50 dark:shadow-none flex flex-col items-center active:scale-95 transition-all">
              {icons[i]} <span className="font-bold text-xl text-gray-900 dark:text-white">{text}</span>
            </button>
          ))}
        </div>
      </motion.div>
    );
  };

  const Step4 = () => (
    <motion.div key="st4" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
      <h2 className="text-3xl font-black mb-10 text-gray-950 dark:text-white">{q.q4}</h2>
      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        <button onClick={() => setCurrentStep(5)} className="p-7 rounded-2xl border-2 border-gray-100 dark:border-zinc-800 hover:border-green-500 font-bold text-xl bg-white dark:bg-zinc-900 dark:text-white active:scale-95 transition-all">{q.yes}</button>
        <button onClick={() => setCurrentStep(5)} className="p-7 rounded-2xl border-2 border-gray-100 dark:border-zinc-800 hover:border-green-500 font-bold text-xl bg-white dark:bg-zinc-900 text-gray-400 active:scale-95 transition-all">{q.no}</button>
      </div>
    </motion.div>
  );

  const Step5 = () => (
    <motion.div key="st5" variants={variants} initial="initial" animate="animate" exit="exit" className="max-w-md mx-auto">
      <h2 className="text-3xl font-black mb-2 text-center text-gray-950 dark:text-white">{q.q5}</h2>
      <p className="text-gray-500 text-center mb-10 text-lg">{q.q5_sub}</p>
      <div className="space-y-5">
        <div className="relative"><User className="absolute left-5 top-5 text-gray-300" /> <input className="w-full p-5 pl-14 rounded-2xl border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 dark:text-white focus:ring-2 ring-green-500 outline-none text-lg" placeholder={q.name} /></div>
        <div className="relative"><Phone className="absolute left-5 top-5 text-gray-300" /> <input className="w-full p-5 pl-14 rounded-2xl border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 dark:text-white focus:ring-2 ring-green-500 outline-none text-lg" placeholder="+996 (___) __-__-__" /></div>
        <button onClick={() => setCurrentStep(6)} className="w-full bg-green-700 text-white py-6 rounded-2xl font-black text-xl hover:bg-green-800 shadow-xl shadow-green-900/30 transition-all active:scale-95">{q.btnNext}</button>
      </div>
    </motion.div>
  );

  const Step6 = () => (
    <motion.div key="st6" className="text-center py-20 flex flex-col items-center">
      <Loader2 className="w-24 h-24 text-green-600 animate-spin mb-8" />
      <h2 className="text-3xl font-bold text-gray-950 dark:text-white">{q.loading}</h2>
    </motion.div>
  );

  const Step7 = () => (
    <motion.div key="st7" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center py-10">
      <div className="w-28 h-28 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-10"><CheckCircle className="w-16 h-16 text-green-600" /></div>
      <h2 className="text-4xl font-black mb-5 uppercase text-gray-950 dark:text-white">{q.finalTitle}</h2>
      <p className="text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">{q.finalDesc}</p>
      <button onClick={onClose} className="bg-gray-900 dark:bg-green-700 text-white px-14 py-5 rounded-2xl font-bold text-xl active:scale-95">{q.btnHome}</button>
    </motion.div>
  );

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white dark:bg-zinc-950 rounded-[2.5rem] w-full max-w-4xl min-h-[600px] shadow-2xl relative p-10 md:p-16 overflow-hidden border border-gray-100 dark:border-zinc-800">
        <div className="flex justify-between items-center mb-14">
          <div className="flex items-center gap-5">
            <div className="bg-green-700 text-white px-4 py-1.5 rounded-lg font-black text-sm uppercase">BOOKIMED</div>
            <div className="h-7 w-[1px] bg-gray-200 dark:bg-zinc-800" />
            <span className="text-gray-400 font-bold text-sm">{q.step} {currentStep} {q.of} 7</span>
          </div>
          <button onClick={onClose} className="p-3.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl transition-colors text-gray-400"><X /></button>
        </div>
        <div className="min-h-[420px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {currentStep === 1 && <Step1 />}
            {currentStep === 2 && <Step2 />}
            {currentStep === 3 && <Step3 />}
            {currentStep === 4 && <Step4 />}
            {currentStep === 5 && <Step5 />}
            {currentStep === 6 && <Step6 />}
            {currentStep >= 7 && <Step7 />}
          </AnimatePresence>
        </div>
        {currentStep > 1 && currentStep < 6 && (
          <button onClick={() => setCurrentStep(currentStep - 1)} className="absolute bottom-12 left-12 flex items-center gap-2.5 text-gray-400 hover:text-green-700 font-bold transition-colors">
            <ArrowLeft size={20} /> {q.btnBack}
          </button>
        )}
      </motion.div>
    </div>
  );
};