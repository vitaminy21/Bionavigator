import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';

const App = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 px-6 sm:px-12 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-serif font-bold text-2xl text-blue-950 flex items-center gap-2">
            <span className="text-teal-600">Bio</span>Navigator.ai
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Services />
        <Team />
        <Testimonials />
        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-slate-300 py-12 px-6 text-center">
        <p className="font-sans text-sm">© {new Date().getFullYear()} BioNavigator.ai. Всі права захищені.</p>
      </footer>
    </div>
  );
};

export default App;
