import { motion } from 'framer-motion';

export const ClinicDetail = ({ clinic, onBack, onOpenQuiz }) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="relative max-w-7xl mx-auto px-4 py-12 bg-white dark:bg-zinc-950 transition-colors"
    >
      <button 
        onClick={onBack}
        className="fixed top-24 right-6 z-50 w-12 h-12 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-full flex items-center justify-center shadow-xl text-gray-500 hover:text-red-500 transition-all active:scale-90"
      >
        <span className="text-2xl font-light">✕</span>
      </button>

      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-green-700 dark:text-green-500 font-bold hover:gap-3 transition-all"
        >
          <span className="text-xl">←</span> Назад к поиску
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <div className="lg:col-span-8">
          
          <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[350px] md:h-[450px] mb-8 rounded-[32px] overflow-hidden shadow-sm">
            <div className="col-span-2 row-span-2 bg-zinc-200 dark:bg-zinc-800 relative group">
               <div className="absolute inset-0 flex items-center justify-center text-zinc-400 opacity-50 italic">Главный вид</div>
            </div>
            <div className="col-span-2 bg-zinc-100 dark:bg-zinc-800"></div>
            <div className="bg-zinc-100 dark:bg-zinc-800"></div>
            <div className="bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-white text-xs font-black cursor-pointer hover:bg-zinc-600 transition-colors">
               +15 ФОТО
            </div>
          </div>

          <div className="flex border-b dark:border-zinc-800 gap-8 mb-10 overflow-x-auto no-scrollbar sticky top-[64px] bg-white dark:bg-zinc-950 z-30 py-2">
            {['Обзор', 'Специалисты', 'Цены', 'Отзывы'].map((tab, i) => (
              <button key={tab} className={`pb-4 text-sm font-black uppercase tracking-widest whitespace-nowrap ${i === 0 ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-400'}`}>
                {tab}
              </button>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 dark:text-white leading-tight">
            {clinic.name} — центр стоматологии
          </h1>

          <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            <p className="mb-8">{clinic.desc} Мы обеспечиваем премиальный сервис и гарантируем результат на все виды работ.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
               {[
                 {t: "Режим работы", v: "09:00 - 21:00"},
                 {t: "Прием", v: "По записи"},
                 {t: "Парковка", v: "Бесплатная"},
                 {t: "Детский зал", v: "Есть"}
               ].map(item => (
                 <div key={item.t} className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-zinc-800">
                   <div className="text-xs text-gray-400 uppercase font-bold">{item.t}</div>
                   <div className="font-bold dark:text-white">{item.v}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 relative">
          <div className="sticky top-24 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-8 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-3xl mb-4">
                🦷
              </div>
              <h3 className="text-xl font-black mb-2 dark:text-white">Консультация</h3>
              <p className="text-sm text-gray-500 mb-8 font-medium">Оставьте заявку, и мы подберем для вас лучший план лечения</p>
              
              <div className="flex justify-center gap-3 mb-8 w-full">
                {['WhatsApp', 'Telegram', 'Phone'].map((name) => (
                  <button key={name} className="flex-1 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    {name}
                  </button>
                ))}
              </div>

              <button 
                onClick={onOpenQuiz}
                className="w-full bg-[#FF6B4E] hover:bg-[#FF5A36] text-white py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-orange-500/20 active:scale-95 mb-4"
              >
                ЗАПИСАТЬСЯ
              </button>
              
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Онлайн сейчас
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.section>
  );
};