import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from "./components/Header";
import Footer from './components/Footer';
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import PriceTable from './components/PriceTable';
import { DisclaimerSection } from './components/DisclaimerSection';
import { Advantages } from './components/Advantages';
import { CoordinatorBanner } from './components/CoordinatorBanner';
import { ClinicList } from './components/ClinicList';
import { Reviews } from './components/Reviews';
import { FloatingFooter } from './components/FloatingFooter';
import { QuizModal } from './Quiz/QuizModal';
import { ClinicDetail } from './components/ClinicDetail';
import GeoMapSection from './components/GeoMapSection';
import ClinicProfile from './components/ClinicProfile';
import CountriesSection from './components/CountriesSection';

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [lang, setLang] = useState("ru");
  const [dark, setDark] = useState(false);

  const [selectedClinic, setSelectedClinic] = useState(null);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  const translations = {
    ru: {
      header: { call: "Заказать звонок", about: "О нас", team: "Наша команда", services: "Услуги" },
      disclaimer: {
        text: "Данные подтверждены по состоянию на Март 2026 года. Информация основана на запросах пациентов и официальных расценках от 15 клиник Бишкека.",
        btn: "Выберите процедуру"
      }
    },
    en: {
      header: { call: "Request a call", about: "About us", team: "Our team", services: "Services" },
      disclaimer: {
        text: "Data verified as of March 2026. Information is based on patient requests and official rates from 15 clinics in Bishkek.",
        btn: "Choose procedure"
      }
    },
    kg: {
      header: { call: "Чалуу сураныч", about: "Биз жөнүндө", team: "Биздин команда", services: "Кызматтар" },
      disclaimer: {
        text: "Маалыматтар 2026-жылдын март айына карата тастыкталган. Маалымат бейтаптардын суроо-талаптарына негизделген.",
        btn: "Процедураны тандаңыз"
      }
    }
  };

  const current = translations[lang];
  const openQuiz = () => setIsQuizOpen(true);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-slate-900 dark:text-gray-100 transition-colors duration-300">

      <Header
        onOpenQuiz={openQuiz}
        lang={lang}
        setLang={setLang}
        dark={dark}
        setDark={setDark}
        t={current.header}
      />

      <main className="pt-16">
        <AnimatePresence mode="wait">
          {selectedClinic ? (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ClinicDetail
                clinic={selectedClinic}
                onBack={() => setSelectedClinic(null)}
                onOpenQuiz={openQuiz}
              />
            </motion.div>
          ) : (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero />
              <Stats />
              <PriceTable />

              <DisclaimerSection
                onOpenQuiz={openQuiz}
                t={current.disclaimer}
              />

              <Advantages />
              <CoordinatorBanner />

              <ClinicList
                onOpenQuiz={openQuiz}
                onSelectClinic={(clinic) => setSelectedClinic(clinic)}
              />

              <Reviews />

              <GeoMapSection />
              <ClinicProfile />
              <CountriesSection />

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingFooter onOpenQuiz={openQuiz} />

      <AnimatePresence>
        {isQuizOpen && (
          <QuizModal onClose={() => setIsQuizOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}