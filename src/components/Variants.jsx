import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, CheckCircle, AlertCircle, Calendar, Clock, User, Phone, Mail, Loader2 } from 'lucide-react';

const variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 }
};

export const QuizModal = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (currentStep === 6) {
      const timer = setTimeout(() => setCurrentStep(7), 1500);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const Step1 = () => (
    <motion.div key="st1" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
      <span className="text-green-700 font-bold text-sm uppercase">2-минутный медицинский опрос</span>
      <h2 className="text-3xl font-black mt-4 mb-10">Вас интересуют процедуры в области стоматологии?</h2>
      <div className="space-y-4 max-w-md mx-auto">
        <button onClick={() => setCurrentStep(3)} className="w-full flex items-center justify-between p-6 rounded-2xl border-2 border-gray-100 hover:border-green-500 transition-all bg-white group">
          <div className="flex items-center gap-4"><CheckCircle className="text-green-600 w-8 h-8" /><span className="text-xl font-bold">Да</span></div>
          <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-green-500" />
        </button>
        <button onClick={() => setCurrentStep(2)} className="w-full flex items-center justify-between p-6 rounded-2xl border-2 border-gray-100 hover:border-red-500 transition-all bg-white group">
          <div className="flex items-center gap-4"><AlertCircle className="text-red-600 w-8 h-8" /><span className="text-xl font-bold">Нет</span></div>
          <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-red-500" />
        </button>
      </div>
    </motion.div>
  );

  const Step2 = () => (
    <motion.div key="st2" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
      <h2 className="text-3xl font-bold mb-8">Укажите направление</h2>
      <div className="grid grid-cols-2 gap-3 max-w-2xl mx-auto">
        {["Ортопедия", "Пластика", "Реабилитация", "Ревматология", "Хирургия", "Нейрохирургия", "Спинальная", "Стоматология"].map(item => (
          <button key={item} onClick={() => setCurrentStep(3)} className="p-4 rounded-xl border border-gray-200 hover:bg-green-50 hover:border-green-500 font-medium transition-all">
            {item}
          </button>
        ))}
      </div>
    </motion.div>
  );

  const Step3 = () => (
    <motion.div key="st3" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
      <h2 className="text-3xl font-black mb-10">Когда вы планируете визит?</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { t: 'Как можно скорее', i: <Clock className="w-10 h-10 text-green-600" /> },
          { t: 'В течение 1-2 месяцев', i: <Calendar className="w-10 h-10 text-green-600" /> },
          { t: 'Просто узнаю цены', i: <AlertCircle className="w-10 h-10 text-green-600" /> }
        ].map((item, i) => (
          <button key={i} onClick={() => setCurrentStep(4)} className="p-8 rounded-3xl border-2 border-gray-100 hover:border-green-500 hover:shadow-xl transition-all flex flex-col items-center gap-4 bg-white">
            {item.i}
            <span className="font-bold">{item.t}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );

  const Step4 = () => (
    <motion.div key="st4" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
      <h2 className="text-3xl font-black mb-10">Есть ли у вас панорамный снимок зубов?</h2>
      <div className="flex flex-col gap-4 max-w-md mx-auto">
        <button onClick={() => setCurrentStep(5)} className="p-6 rounded-2xl border-2 border-gray-100 hover:border-green-500 font-bold text-xl bg-white">Да, есть снимок</button>
        <button onClick={() => setCurrentStep(5)} className="p-6 rounded-2xl border-2 border-gray-100 hover:border-green-500 font-bold text-xl bg-white text-gray-400">Нет, сделаю позже</button>
      </div>
    </motion.div>
  );

  const Step5 = () => (
    <motion.div key="st5" variants={variants} initial="initial" animate="animate" exit="exit" className="max-w-md mx-auto">
      <h2 className="text-3xl font-black mb-2 text-center">Последний шаг</h2>
      <p className="text-gray-500 text-center mb-8">Введите данные, чтобы мы отправили вам расчет</p>
      <div className="space-y-4">
        <div className="relative">
          <User className="absolute left-4 top-4 text-gray-400" />
          <input className="w-full p-4 pl-12 rounded-xl border border-gray-200 focus:ring-2 ring-green-500 outline-none" placeholder="Ваше имя" />
        </div>
        <div className="relative">
          <Phone className="absolute left-4 top-4 text-gray-400" />
          <input className="w-full p-4 pl-12 rounded-xl border border-gray-200 focus:ring-2 ring-green-500 outline-none" placeholder="+996 (___) __-__-__" />
        </div>
        <button onClick={() => setCurrentStep(6)} className="w-full bg-green-700 text-white py-5 rounded-2xl font-black text-xl hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all">Продолжить</button>
      </div>
    </motion.div>
  );

  const Step6 = () => (
    <motion.div key="st6" className="text-center py-20 flex flex-col items-center">
      <Loader2 className="w-20 h-20 text-green-600 animate-spin mb-6" />
      <h2 className="text-2xl font-bold">Подбираем предложения для вас...</h2>
      <p className="text-gray-400 mt-2">Это займет всего секунду</p>
    </motion.div>
  );

  const Step7_Final = () => (
    <motion.div key="st7" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center py-10">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      <h2 className="text-4xl font-black mb-4 uppercase">Заявка принята!</h2>
      <p className="text-xl text-gray-600 mb-10 leading-relaxed">Наш врач-координатор свяжется с вами в течение 15 минут для уточнения деталей.</p>
      <button onClick={onClose} className="bg-gray-900 text-white px-12 py-5 rounded-2xl font-bold text-lg">Вернуться на сайт</button>
    </motion.div>
  );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[2.5rem] w-full max-w-4xl min-h-[600px] shadow-2xl relative p-8 md:p-14"
      >
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="bg-green-700 text-white px-3 py-1 rounded font-bold">BOOKIMED</div>
            <div className="h-6 w-[1px] bg-gray-200" />
            <span className="text-gray-400 font-medium">Шаг {currentStep} из 7</span>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-full transition-colors"><X /></button>
        </div>

        <div className="min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {currentStep === 1 && <Step1 />}
            {currentStep === 2 && <Step2 />}
            {currentStep === 3 && <Step3 />}
            {currentStep === 4 && <Step4 />}
            {currentStep === 5 && <Step5 />}
            {currentStep === 6 && <Step6 />}
            {currentStep >= 7 && <Step7_Final />}
          </AnimatePresence>
        </div>

        {currentStep > 1 && currentStep < 6 && (
          <button onClick={() => setCurrentStep(currentStep - 1)} className="absolute bottom-10 left-10 flex items-center gap-2 text-gray-400 hover:text-green-700 font-bold transition-colors">
            <ArrowLeft size={18} /> Назад
          </button>
        )}
      </motion.div>
    </div>
  );
};