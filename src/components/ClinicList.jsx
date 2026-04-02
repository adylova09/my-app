import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const clinics = [
  { name: "Clinic Esthetic", rating: 5.0, reviews: 12, desc: "Ведущий центр цифровой стоматологии в Бишкеке. Современные методы имплантации и протезирования.", img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800" },
  { name: "EuroDent", rating: 4.9, reviews: 45, desc: "Европейское качество материалов и оборудования. Опытные врачи из зарубежных клиник.", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800" },
  { name: "Дипломат", rating: 4.8, reviews: 30, desc: "Профессиональная имплантация и челюстно-лицевая хирургия любой сложности.", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800" },
  { name: "ProfiSmile", rating: 5.0, reviews: 8, desc: "Эстетическая реставрация и виниры за один день с использованием 3D технологий.", img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800" },
  { name: "CityDent", rating: 4.7, reviews: 22, desc: "Семейная стоматология с заботой о каждом пациенте. Доступные цены и высокое качество.", img: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800" },
  { name: "Dental Luxury", rating: 4.9, reviews: 15, desc: "Премиальное обслуживание и инновационные методы лечения зубов без боли.", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800" },
  { name: "Smail KG", rating: 4.6, reviews: 18, desc: "Современная стоматология в центре города. Все виды услуг от чистки до имплантации.", img: "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=800" },
  { name: "Здоровые Зубы", rating: 4.8, reviews: 25, desc: "Качественное лечение кариеса и десен. Индивидуальный подход к каждому клиенту.", img: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?q=80&w=800" },
  { name: "Elite Dental", rating: 5.0, reviews: 10, desc: "Высокотехнологичная клиника с упором на эстетическую стоматологию и комфорт.", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800" },
];

export const ClinicList = ({ onOpenQuiz, onSelectClinic }) => {
  const [showAll, setShowAll] = useState(false);
  const visibleClinics = showAll ? clinics : clinics.slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-4xl font-black mb-4 text-gray-900 dark:text-white tracking-tight">
        Лучшие клиники Бишкека — {clinics.length} вариантов
      </h2>
      
      <div className="space-y-6">
        <AnimatePresence>
          {visibleClinics.map((clinic, i) => (
            <motion.div
              key={clinic.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 flex flex-col lg:flex-row gap-8 shadow-sm hover:shadow-xl transition-all group"
            >
              
              <div className="w-full lg:w-80 h-56 bg-gray-100 dark:bg-zinc-800 rounded-2xl overflow-hidden relative shadow-inner">
                <img 
                  src={clinic.img} 
                  alt={clinic.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{clinic.name}</h3>
                      <p className="text-sm text-gray-400 font-medium">Бишкек, Кыргызстан</p>
                    </div>
                    <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-full border border-yellow-100 dark:border-yellow-900/30">
                      <span className="text-yellow-500 font-bold">{clinic.rating}</span>
                      <span className="text-gray-400 text-[10px] font-bold uppercase">{clinic.reviews} отзыва</span>
                    </div>
                  </div>
                  <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
                    {clinic.desc}
                  </p>
                </div>
                
                <button
                  onClick={() => onSelectClinic(clinic)}
                  className="mt-6 text-green-600 dark:text-green-500 text-xs font-black uppercase tracking-widest hover:text-green-700 transition-colors inline-flex items-center gap-2"
                >
                  Читать подробнее <span>→</span>
                </button>
              </div>

              <div className="w-full lg:w-64 flex flex-col justify-center gap-3 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-zinc-800 pt-6 lg:pt-0 lg:pl-8">
                <div className="text-center mb-2">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Стоимость</span>
                  <p className="text-sm font-bold dark:text-white italic">Индивидуальный расчет</p>
                </div>

                <button
                  onClick={onOpenQuiz}
                  className="w-full bg-green-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-700 shadow-xl shadow-green-600/20 active:scale-95 transition-all"
                >
                  Узнать цену
                </button>

                <button
                  onClick={() => onSelectClinic(clinic)}
                  className="w-full border-2 border-gray-100 dark:border-zinc-800 dark:text-white py-3 rounded-2xl font-bold text-xs hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all"
                >
                  Профиль клиники
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {!showAll && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShowAll(true)}
            className="group flex flex-col items-center gap-4"
          >
            <span className="text-gray-400 dark:text-zinc-500 font-black text-xs uppercase tracking-widest group-hover:text-green-600 transition-colors">
              Показать еще {clinics.length - 3} клиник
            </span>
            <div className="w-12 h-12 rounded-full border-2 border-gray-100 dark:border-zinc-800 flex items-center justify-center group-hover:border-green-600 transition-all">
              <span className="text-gray-400 group-hover:text-green-600 text-xl">↓</span>
            </div>
          </button>
        </div>
      )}
    </section>
  );
};