import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState("ru");
  const [dark, setDark] = useState(false);

  const t = {
    ru: {
      call: "Заказать звонок",
      dentistry: "Стоматология",
      about: "О нас",
      team: "Наша команда",
      services: "Услуги",
    },
    en: {
      call: "Request a call",
      dentistry: "Dentistry",
      about: "About us",
      team: "Our team",
      services: "Services",
    },
    kg: {
      call: "Чалуу сураныч",
      dentistry: "Стоматология",
      about: "Биз жөнүндө",
      team: "Биздин команда",
      services: "Кызматтар",
    },
  };

  const current = t[lang];

  return (
    <>
     <header className="fixed top-0 w-full bg-white dark:bg-zinc-900 border-b border-gray-200 z-50">
  <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">

    <div className="flex items-center gap-4">
      <button onClick={() => setMenuOpen(true)} className="text-2xl">
        ☰
      </button>

      <div className="font-semibold text-xl tracking-tight">
        Bookimed
      </div>

      <div className="flex items-center gap-1 text-sm text-gray-600">
        <span className="font-medium">4.6/5</span>
        <span className="text-green-500">★</span>
        <span className="hidden md:inline">TrustPilot</span>
      </div>
    </div>

    <div className="hidden md:block text-center bg-gray-100 rounded-xl px-6 py-2">
      <div className="font-medium text-sm">{current.dentistry}</div>
      <div className="text-xs text-gray-500">
        Кыргызстан • Бишкек
      </div>
    </div>

    <div className="flex items-center gap-4">
      <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-medium transition">
        {current.call}
      </button>

      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="border border-gray-300 rounded-md px-2 py-1 text-sm"
      >
        <option value="ru">RU</option>
        <option value="en">EN</option>
        <option value="kg">KG</option>
      </select>

      <button
        onClick={() => {
          setDark(!dark);
          document.documentElement.classList.toggle("dark");
        }}
        className="text-lg"
      >
        🌙
      </button>
    </div>

  </div>
</header>

<div 
  className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-zinc-900 shadow-2xl transform transition-transform duration-300 ease-in-out z-[100] ${
    menuOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>
  <div className="p-6">
    <div className="flex justify-between items-center mb-10">
      <div className="font-bold text-xl tracking-tight dark:text-white">Bookimed</div>
      <button 
        onClick={() => setMenuOpen(false)} 
        className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-800 text-xl hover:bg-gray-200 transition-colors"
      >
        ✕
      </button>
    </div>

    <ul className="space-y-6 text-lg font-medium text-gray-700 dark:text-gray-200">
      <li className="hover:text-green-600 cursor-pointer transition-colors" onClick={() => setMenuOpen(false)}>
        {current.about}
      </li>
      <li className="hover:text-green-600 cursor-pointer transition-colors" onClick={() => setMenuOpen(false)}>
        {current.team}
      </li>
      <li className="hover:text-green-600 cursor-pointer transition-colors" onClick={() => setMenuOpen(false)}>
        {current.services}
      </li>
    </ul>

    <div className="mt-12">
       <button className="w-full bg-green-600 text-white py-4 rounded-xl font-bold">
         {current.call}
       </button>
    </div>
  </div>
</div>

{menuOpen && (
  <div
    onClick={() => setMenuOpen(false)}
    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] transition-opacity"
  />
)}
    </>
  );
}