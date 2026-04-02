import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const GeoMapSection = () => {
  return (
    <section className="py-12 bg-gray-50 dark:bg-slate-900 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <MapPin className="text-blue-600 w-8 h-8" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Клиники на карте Бишкека</h2>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 relative bg-slate-200 dark:bg-slate-800"
        >
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
             <p className="text-lg font-medium">Интерактивная карта загружается...</p>
          </div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d93561.1278859942!2d74.50945958739349!3d42.87339891823907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb7dc91b36981%3A0x9469766006e0000!2z0JHQuNGI0LrQtdC6!5e0!3m2!1sru!2skg!4v1710000000000!5m2!1sru!2skg" 
            className="w-full h-full grayscale-[0.5] contrast-[1.1]"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default GeoMapSection;