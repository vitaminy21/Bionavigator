import React from 'react';

const Hero = () => {
  return (
    <section className="bg-white py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-blue-950 leading-tight mb-6">
          Ви впевнені, що не переплачуєте за <span className="text-teal-600">пустишку</span>?
        </h1>
        <p className="font-sans text-lg sm:text-xl text-slate-600 mb-8 max-w-3xl">
          <strong className="text-blue-900 font-semibold">80% добавок приховують реальне дозування.</strong> Обирайте розумом: AI-аналіз складу, розрахунок ціни за 1 мг діючої речовини та пошук найнижчої ціни на ринку.
        </p>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-sans font-medium text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          Підібрати Омегу та дізнатись чесну ціну
        </button>
      </div>
    </section>
  );
};

export default Hero;
