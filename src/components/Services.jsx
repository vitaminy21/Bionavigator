import React from 'react';

const ServiceCard = ({ number, title, description }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
    <div className="text-teal-600 text-3xl mb-4 font-serif font-bold">{number}</div>
    <h3 className="font-serif text-2xl text-blue-950 mb-3">{title}</h3>
    <p className="font-sans text-slate-600 leading-relaxed">{description}</p>
  </div>
);

const Services = () => {
  return (
    <section className="bg-slate-50 py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-blue-950 mb-4">Наші інструменти</h2>
          <p className="font-sans text-lg text-slate-500">Науковий підхід до вашого здоров'я</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard 
            number="01"
            title="Інтерактивний AI-Квіз"
            description="Персоналізований підбір препарату під вашу конкретну ціль здоров'я на основі медичних даних та симптомів."
          />
          <ServiceCard 
            number="02"
            title="Метрика «Чесна ціна»"
            description="Розрахунок реальної вигоди за 100 мг чистої діючої речовини замість маркетингової ціни за красиву банку."
          />
          <ServiceCard 
            number="03"
            title="Об'єктивний рейтинг"
            description="Автоматизований пошук та порівняння цін у перевірених магазинах (iHerb, Rozetka, сертифіковані аптеки)."
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
