import { useState } from "react";

export default function Hero() {
  return (
   <section className="pt-28 pb-16 bg-[#e3ebe6] dark:bg-zinc-900">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">

    <div className="max-w-2xl">
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
        Узнайте о лучших ценах и клиниках по стоматологии в Мадриде в 2026 году
      </h1>

      <button
        className="mt-8 bg-green-700 hover:bg-green-800 text-white px-7 py-3 rounded-full text-lg font-medium transition"
      >
        Получить бесплатную программу
      </button>

      <div className="mt-10 border-l-4 border-green-600 pl-5 flex flex-wrap gap-8">

        <div className="flex items-center gap-3">
          <img
            src="https://yan-daniel.ru/wp-content/uploads/2022/07/0c7a0bf7fe4d6a485fbeb32e1550ee5f.png"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <div className="text-sm">
              Медицинский редактор <span className="underline">Фахад Мавлюд</span>
            </div>
            <div className="text-green-700 text-sm">
              Медицинский редактор, Data Scientist
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <img
            src="https://bagita.com/img/lechenie-zubov-v-stomatologii-v-Cherkassah-v-klinike-Bagita.jpg"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <div className="text-sm">
              Автор <span className="underline">Анна Леонова</span>
            </div>
            <div className="text-sm text-gray-600">
              Руководитель отдела контент-маркетинга
            </div>
          </div>
        </div>

      </div>
    </div>

    <div className="w-full md:w-[480px]">
      <img
        src="https://domler.kz/files/images/items/188/188687v6c4939a4.jpg"
        className="w-full h-[420px] object-cover rounded-xl"
      />
    </div>

  </div>
</section>

  );
}