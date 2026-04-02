import { motion } from 'framer-motion';

export const DisclaimerSection = ({ onOpenQuiz }) => (
  <section className="max-w-7xl mx-auto px-4 py-8">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-gray-50 p-6 rounded-xl border border-gray-100 text-sm text-gray-500 leading-relaxed"
    >
      Данные подтверждены по состоянию на Март 2026 года. Информация основана на запросах пациентов и официальных расценках от 15 клиник Бишкека.
    </motion.div>

    <div className="flex justify-center mt-8">
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenQuiz} 
        className="px-12 py-3 border-2 border-green-700 text-green-700 rounded-lg font-bold hover:bg-green-700 hover:text-white transition-all"
      >
        Выберите процедуру
      </motion.button>
    </div>
  </section>
);