import { motion } from 'framer-motion';
export const Advantages = () => {
  const cards = [
    { title: "Прямые цены и рассрочка", desc: "Вы платите напрямую в клиниках Бишкека. Доступна рассрочка через местные банки." },
    { title: "Проверенные стоматологи", desc: "Мы отобрали лучшие клиники города с международной аккредитацией и опытными врачами." },
    { title: "Бесплатная поддержка", desc: "Наш координатор поможет вам с выбором клиники и записью на прием в любой день." }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-10">Преимущества и гарантии</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2 }}
            className="p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg mb-6" />
            <h3 className="font-bold text-lg mb-4">{card.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};