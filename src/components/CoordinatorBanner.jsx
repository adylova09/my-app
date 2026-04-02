import { motion } from 'framer-motion';

export const CoordinatorBanner = () => (
  <section className="max-w-7xl mx-auto px-4 py-8">
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="bg-green-50 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-10"
    >
      <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-xl">
        <img src="https://regale.clinic/wp-content/uploads/IMG_8601.jpg" alt="Doctor" className="object-cover w-full h-full" />
      </div>
      <div className="flex-1">
        <span className="text-green-700 font-bold text-sm uppercase tracking-wider">Почему именно мы?</span>
        <h2 className="text-4xl font-extrabold mt-2 mb-6 text-gray-900">Ваш личный врач-координатор в Бишкеке</h2>
        <ul className="space-y-4 text-gray-700 font-medium">
          <li>• Оказывает поддержку на всех этапах лечения</li>
          <li>• Помогает выбрать лучшую клинику в городе</li>
          <li>• Обеспечивает быстрый доступ к информации</li>
        </ul>
      </div>
    </motion.div>
  </section>
);