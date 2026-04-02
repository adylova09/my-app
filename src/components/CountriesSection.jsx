import React from 'react';
import { motion } from 'framer-motion';

const CountriesSection = () => {
  const countries = [
    { name: 'Кыргызстан', flag: '🇰🇬', clinics: '15 клиник' },
    { name: 'Казахстан', flag: '🇰🇿', clinics: '8 клиник' },
    { name: 'Турция', flag: '🇹🇷', clinics: '12 клиник' },
    { name: 'Южная Корея', flag: '🇰🇷', clinics: '5 клиник' },
    { name: 'Россия', flag: 'RU', clinics: '20 клиник' },
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-slate-900 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Доступные направления</h2>
          <p className="text-gray-600 dark:text-gray-400">Выберите страну для поиска специализированных медицинских центров</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] shadow-xl shadow-blue-500/5 cursor-pointer text-center border border-transparent hover:border-blue-500 transition-all"
            >
              <div className="text-6xl mb-4">{country.flag}</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{country.name}</h3>
              <p className="text-blue-600 font-medium">{country.clinics}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountriesSection;