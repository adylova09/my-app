import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Reviews = ({ t }) => {
  const [showAll, setShowAll] = useState(false);

  const content = t?.reviews || {
    title: "Отзывы: опыт пациентов в Бишкеке",
    btnShow: "Все отзывы",
    btnHide: "Свернуть",
    anonymous: "Анонимный отзыв",
    location: "Бишкек, Кыргызстан",
    verified: "Отзыв подтвержден",
    text: "Лечил зубы в одной из клиник города. Всё прошло отлично, оборудование новое, врачи вежливые. Спасибо за помощь в выборе!",
    clinicTag: "Клиника Бишкек",
    showMoreMobile: "Смотреть все 16 отзывов"
  };

  const allReviews = Array.from({ length: 16 });
  const visibleReviews = showAll ? allReviews : allReviews.slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
          {content.title}
        </h2>
        
        <button 
          onClick={() => setShowAll(!showAll)}
          className="bg-green-700 dark:bg-green-600 hover:bg-green-800 dark:hover:bg-green-500 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-xs transition-all active:scale-95 shadow-lg shadow-green-900/20"
        >
          {showAll ? content.btnHide : content.btnShow}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleReviews.map((_, i) => (
            <motion.div 
              key={i}
              layout 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: showAll ? i * 0.02 : 0 }}
              className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2rem] border border-transparent hover:border-green-100 dark:hover:border-green-900/50 hover:bg-white dark:hover:bg-zinc-900/80 hover:shadow-2xl hover:shadow-green-900/5 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-sm text-xl border border-gray-100 dark:border-zinc-700">
                  👤
                </div>
                <div>
                  <p className="font-black text-sm text-gray-900 dark:text-white">{content.anonymous}</p>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{content.location}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-sm">★★★★★</div>
                <span className="text-[10px] text-green-600 dark:text-green-500 ml-3 font-black uppercase tracking-widest">
                  {content.verified}
                </span>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-8 italic leading-relaxed font-medium">
                "{content.text}"
              </p>

              <div className="pt-6 border-t border-gray-100 dark:border-zinc-800">
                <span className="inline-block px-4 py-1.5 border border-green-700/30 dark:border-green-500/30 text-green-700 dark:text-green-400 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-green-700 group-hover:text-white transition-colors">
                  {content.clinicTag}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {!showAll && (
        <div className="mt-12 text-center md:hidden">
           <button 
             onClick={() => setShowAll(true)}
             className="text-green-700 dark:text-green-500 font-black border-b-2 border-green-700 dark:border-green-500 pb-1 uppercase tracking-widest text-xs"
           >
             {content.showMoreMobile}
           </button>
        </div>
      )}
    </section>
  );
};