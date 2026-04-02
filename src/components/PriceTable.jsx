import { motion } from 'framer-motion';

const data = [
  { service: 'Установка металлокерамической коронки', kg: 'от 4 500 сом', ru: 'от 12 000 ₽', tr: 'от 150 $' },
  { service: 'Установка винира (E-max)', kg: 'от 18 000 сом', ru: 'от 35 000 ₽', tr: 'от 250 $ ' },
  { service: 'Имплантация зуба (под ключ)', kg: 'от 25 000 сом', ru: 'от 55 000 ₽', tr: 'от 450 $' },
  { service: 'Отбеливание зубов (Zoom 4)', kg: 'от 12 000 сом', ru: 'от 25 000 ₽', tr: 'от 200 $' },
  { service: 'Брекет-система (металлическая)', kg: 'от 30 000 сом', ru: 'от 75 000 ₽', tr: 'от 700 $' },
];

const flags = {
  kg: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Flag_of_Kyrgyzstan.svg',
  ru: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Russia.svg',
  tr: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Turkey.svg',
};

export default function PriceTable() {
  return (
    <section className="py-20 bg-gray-50 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-[1.1] tracking-tight">
              Сравнение цен на <span className="text-green-700">стоматологию</span>
            </h2>
            <p className="mt-5 text-gray-500 text-lg font-medium">
              Узнайте, сколько вы экономите, выбирая проверенные клиники Бишкека.
            </p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-700 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-green-900/20 hover:bg-green-800 transition-all"
          >
            Рассчитать мой план лечения
          </motion.button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-gray-50/50 text-[12px] uppercase tracking-[0.2em] text-gray-400">
                  <th className="p-8 w-1/3">Процедура</th>
                  <th className="p-8 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <img src={flags.kg} className="w-8 h-5 shadow-md object-cover rounded-sm" alt="KG" />
                      <span className="font-black text-gray-900">Кыргызстан</span>
                    </div>
                  </th>
                  <th className="p-8 text-center border-x border-gray-100/50">
                    <div className="flex flex-col items-center gap-3">
                      <img src={flags.ru} className="w-8 h-5 shadow-md object-cover rounded-sm" alt="RU" />
                      <span className="font-black text-gray-900">Россия</span>
                    </div>
                  </th>
                  <th className="p-8 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <img src={flags.tr} className="w-8 h-5 shadow-md object-cover rounded-sm" alt="TR" />
                      <span className="font-black text-gray-900">Турция</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.map((item, idx) => (
                  <tr key={idx} className="hover:bg-green-50/20 transition-all group">
                    <td className="p-8 font-bold text-gray-800 group-hover:text-green-700 transition-colors text-lg">
                      {item.service}
                    </td>
                    <td className="p-8 text-center">
                      <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-xl font-black text-base shadow-sm border border-green-200/50">
                        {item.kg}
                      </div>
                    </td>
                    <td className="p-8 text-center border-x border-gray-100/30 text-gray-900 font-bold">
                      {item.ru}
                    </td>
                    <td className="p-8 text-center text-gray-900 font-bold">
                      {item.tr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col md:flex-row justify-between items-center p-6 bg-white rounded-2xl border border-dashed border-gray-200 gap-4">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
             <p className="text-sm text-gray-500 font-medium">Данные обновлены сегодня на основе прайсов 20 клиник Бишкека</p>
          </div>
          <p className="text-xs text-gray-400 uppercase tracking-widest italic">Цены носят информационный характер</p>
        </div>

      </div>
    </section>
  );
}