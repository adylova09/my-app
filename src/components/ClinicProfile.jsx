import React from 'react';
import { Star, Phone, Clock, ShieldCheck } from 'lucide-react';

const ClinicProfile = () => {
  return (
    <section className="py-16 bg-white dark:bg-slate-950 px-4">
      <div className="max-w-7xl mx-auto bg-slate-50 dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-1/3">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
            alt="Clinic" 
            className="rounded-2xl w-full h-72 object-cover shadow-lg"
          />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
              <ShieldCheck size={14} /> Проверено
            </span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
          </div>
          
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Медицинский центр "Здоровье"</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
            Ведущая многопрофильная клиника в центре Бишкека. Современное оборудование из Германии, врачи высшей категории и индивидуальный подход к каждому пациенту.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs uppercase font-bold text-gray-500">Телефон</p>
                <p className="font-semibold">+996 700 123 456</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs uppercase font-bold text-gray-500">График работы</p>
                <p className="font-semibold">08:00 — 20:00 (Пн-Сб)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicProfile;