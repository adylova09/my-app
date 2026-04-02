import { motion } from 'framer-motion';

export const FloatingFooter = ({ onOpenQuiz }) => (
  <motion.div 
    initial={{ y: 100, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 1, duration: 0.5, type: 'spring' }}
    className="fixed bottom-0 left-0 w-full bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.08)] py-5 px-6 z-50 border-t border-gray-100"
  >
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
      <p className="text-xl font-medium text-gray-950">
        Получите программу по стоматологии по лучшей цене в Бишкеке
      </p>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenQuiz} 
        className="bg-green-700 text-white px-10 py-4 rounded-xl font-bold text-base hover:bg-green-800 transition-colors shadow-lg shadow-green-900/10 whitespace-nowrap"
      >
        Получить предложение бесплатно
      </motion.button>
    </div>
  </motion.div>
);