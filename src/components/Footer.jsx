import { motion } from 'framer-motion';

export default function Footer() {
  const awards = [
    { title: "Global Healthcare Accreditation (GHA)", desc: "Международная сертификация", icon: "🏆" },
    { title: "Лучший опыт медицинского туризма", desc: "Medical Tourism Assoc.", icon: "🥇" },
    { title: "Лучший медицинский стартап в Европе", desc: "W-awards", icon: "📈" },
    { title: "Превосходный опыт пациентов", desc: "Temos Accredited", icon: "⭐" },
    { title: "Высокие стандарты качества", desc: "Diplomatic Council", icon: "⚖️" },
    { title: "Безопасное использование сайта", desc: "Cloudflare Secured", icon: "🛡️" },
  ];

  return (
    <footer className="w-full font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-[#15803d] py-10 px-4 text-center"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex gap-2 h-20">
             <div className="w-12 h-20 bg-white/20 rounded-lg border border-white/30" />
             <div className="w-12 h-20 bg-white/20 rounded-lg border border-white/30" />
          </div>
          <h2 className="text-white text-2xl md:text-3xl font-bold max-w-3xl leading-tight">
            Получите скидки по эстетической медицине в приложении Bookimed
          </h2>
        </div>
      </motion.div>

      <div className="bg-black text-white pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-gray-800">
            <div className="lg:col-span-1">
              <p className="text-gray-500 text-[10px] mb-6 uppercase tracking-widest">сервис поиска лечения</p>
              <h3 className="text-xl font-bold mb-6 tracking-tight">О нас пишут</h3>
              <div className="space-y-2 text-lg">
                <p>4.1/5 • <span className="text-gray-500">Google</span></p>
                <p>4.8/5 • <span className="text-gray-500">Facebook</span></p>
              </div>
              <div className="flex gap-3 mt-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-9 h-9 rounded-full border border-gray-800 hover:border-green-600 transition-colors cursor-pointer" />
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-base">Пациенту</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Клиники</li>
                <li className="hover:text-white cursor-pointer transition-colors">Врачи</li>
                <li className="hover:text-white cursor-pointer transition-colors">Блог</li>
                <li className="hover:text-white cursor-pointer transition-colors">Гайды</li>
                <li className="hover:text-white cursor-pointer transition-colors">Ваши гарантии</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-base">Про</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Про Bookimed</li>
                <li className="hover:text-white cursor-pointer transition-colors">Как это работает</li>
                <li className="hover:text-white cursor-pointer transition-colors">Наши врачи и авторы</li>
                <li className="hover:text-white cursor-pointer transition-colors">Медицинские консультанты</li>
                <li className="hover:text-white cursor-pointer transition-colors">Общественное влияние</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-base">Партнерам</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Добавить клинику</li>
                <li className="hover:text-white cursor-pointer transition-colors">Войти как партнер</li>
                <li className="hover:text-white cursor-pointer transition-colors">Блог</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-base">Политики</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Условия использования</li>
                <li className="hover:text-white cursor-pointer transition-colors">Конфиденциальность</li>
                <li className="hover:text-white cursor-pointer transition-colors">Политика отзывов</li>
                <li className="hover:text-white cursor-pointer transition-colors">Финансовая политика</li>
                <li className="hover:text-white cursor-pointer transition-colors">Ранжирование клиник</li>
              </ul>
            </div>
          </div>

          <div className="py-12 border-b border-gray-800 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {awards.map((award, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 mb-4 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                  {award.icon}
                </div>
                <h5 className="text-[10px] font-bold uppercase tracking-tighter leading-tight mb-1">{award.title}</h5>
                <p className="text-[9px] text-gray-500 leading-tight">{award.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="py-12 grid grid-cols-1 lg:grid-cols-3 gap-12 text-gray-500 text-[13px] leading-relaxed">
            <div className="lg:col-span-2">
              <p>
                Bookimed — международная платформа медицинского туризма, которая с 2014 года соединяет пациентов и клиники по всему миру. 
                Наша основная миссия — помогать людям. Каждый день мы усердно работаем над тем, чтобы сделать ваш путь к здоровью 
                максимально простым и безопасным. Для этого мы сотрудничаем с лучшими клиниками и врачами. По всей планете, 
                где бы вы ни находились, Bookimed создан людьми и для людей. И это наша главная ценность.
              </p>
            </div>
            <div className="border-l border-gray-800 pl-8">
              <p className="italic">
                Информация на сайте не может быть использована для постановки диагноза, назначения лечения и не заменяет приём врача.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-900 text-gray-600 text-[11px] flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2014-2026 Bookimed. Все права защищены. Регистрация Bookimed Limited No. 2371039</p>
            <p className="uppercase tracking-widest">Бишкек • Кыргызстан</p>
          </div>

        </div>
      </div>
    </footer>
  );
}