import React from 'react';

const ContactForm = () => {
  return (
    <section className="bg-white py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto bg-slate-50 p-8 sm:p-12 rounded-3xl shadow-sm border border-slate-100">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl text-blue-950 mb-4">Безкоштовний AI-підбір вітамінів</h2>
          <p className="font-sans text-slate-600">Заповніть форму, і наша система складе для вас персональний рейтинг препаратів.</p>
        </div>
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-sans text-sm font-medium text-blue-900 mb-2">Ім'я</label>
            <input type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-colors outline-none font-sans text-slate-700" placeholder="Ваше ім'я" />
          </div>
          <div>
            <label htmlFor="concern" className="block font-sans text-sm font-medium text-blue-900 mb-2">Що вас турбує?</label>
            <select id="concern" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-colors outline-none font-sans text-slate-700 bg-white">
              <option value="">Оберіть ціль здоров'я...</option>
              <option value="sleep">Поганий сон / безсоння</option>
              <option value="stress">Стрес / тривожність</option>
              <option value="joints">Біль у суглобах</option>
              <option value="energy">Брак енергії / втома</option>
              <option value="immunity">Підтримка імунітету</option>
            </select>
          </div>
          <div>
            <label htmlFor="email" className="block font-sans text-sm font-medium text-blue-900 mb-2">Email для отримання звіту</label>
            <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-colors outline-none font-sans text-slate-700" placeholder="your@email.com" />
          </div>
          <button type="submit" className="w-full bg-blue-950 hover:bg-blue-900 text-white font-sans font-medium text-lg px-8 py-4 rounded-xl shadow-md transition-colors mt-8">
            Отримати персональний рейтинг
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
