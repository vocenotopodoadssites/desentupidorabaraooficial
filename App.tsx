
import React, { useEffect } from 'react';
import Background3D from './components/Background3D';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Services from './components/Services';
import Features from './components/Features';
import LocationSection from './components/LocationSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <Background3D />
      
      {/* Header / Logo */}
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/5 px-4 py-2 backdrop-blur-md">
        <div className="container mx-auto max-w-6xl flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                <img 
                    src="https://i.imgur.com/U4EJCHg.png" 
                    alt="Logo Desentupidora Barão" 
                    className="w-full h-full object-contain"
                />
            </div>
            <div className="flex flex-col">
                <span className="text-sm md:text-base font-black tracking-tighter leading-none">DESENTUPIDORA</span>
                <span className="text-lg md:text-xl font-black tracking-widest leading-none text-blue-500">BARÃO</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
              <a 
                href="https://wa.me/5511985339433" 
                className="flex items-center gap-2 font-black text-blue-400 hover:text-blue-300 transition-colors text-base md:text-lg"
              >
                (11) 98533-9433
              </a>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest hidden sm:block">Urgência 24h</span>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        
        <div className="reveal">
          <ProblemSolution />
        </div>
        
        <div className="reveal">
          <Services />
        </div>
        
        <div className="reveal">
          <Features />
        </div>
        
        <div className="reveal">
          <LocationSection />
        </div>
        
        <div className="reveal">
          <CTASection />
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
