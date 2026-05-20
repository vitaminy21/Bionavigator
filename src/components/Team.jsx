import React from 'react';

const TeamMember = ({ role, name, description }) => (
  <div className="flex flex-col items-center text-center p-6">
    <div className="w-24 h-24 bg-slate-200 rounded-full mb-6 flex items-center justify-center text-slate-400">
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
    </div>
    <h4 className="font-serif text-xl text-blue-950 mb-1">{name}</h4>
    <span className="font-sans text-sm text-teal-600 font-medium mb-3 uppercase tracking-wider">{role}</span>
    <p className="font-sans text-slate-600 text-sm leading-relaxed">{description}</p>
  </div>
);

const Team = () => {
  return (
    <section className="bg-white py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-blue-950 mb-4">Команда експертів</h2>
          <p className="font-sans text-lg text-slate-500">Наука та дані на сторожі вашого гаманця</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <TeamMember 
            name="Олена Коваленко"
            role="Chief Medical Researcher"
            description="Відповідає за інтеграцію бази клінічних досліджень Examine.com та доказову медицину."
          />
          <TeamMember 
            name="Михайло Петренко"
            role="Lead Data Scientist"
            description="Розробник алгоритму парсингу та пошуку найнижчих цін на основі вартості 1 мг речовини."
          />
          <TeamMember 
            name="Анна Іванова"
            role="Незалежний нутриціолог"
            description="Забезпечує суворий контроль якості та перевіряє біодоступність форм мінералів і вітамінів."
          />
        </div>
      </div>
    </section>
  );
};

export default Team;
