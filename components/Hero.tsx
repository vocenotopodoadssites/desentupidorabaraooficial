
import React from 'react';
import { MessageCircle, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full mb-8 animate-bounce">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
              <span className="text-blue-400 text-sm font-semibold tracking-wide uppercase">Atendimento 24h na Grande SP</span>
            </div>
            
            <div className="flex flex-col md:flex-row items-center lg:items-start gap-6 mb-6">
              {/* Logo Oficial da Desentupidora Barão */}
              <div className="w-32 h-32 md:w-48 md:h-48 flex-shrink-0 animate-float">
                <img 
                  src="https://i.imgur.com/U4EJCHg.png" 
                  alt="Logo Desentupidora Barão" 
                  className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(37,99,235,0.5)]"
                />
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                Entupiu? A <span className="text-gradient">Desentupidora Barão</span> resolve agora.
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0">
              Desentupimento rápido, limpo e sem quebra-quebra. Atendimento emergencial imediato via WhatsApp para residências e empresas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold px-10 py-5 rounded-2xl shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-1 active:scale-95"
              >
                <MessageCircle className="w-6 h-6" />
                Chamar no WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              {[
                { icon: <Clock className="w-5 h-5 text-blue-400" />, text: "Chegada rápida" },
                { icon: <ShieldCheck className="w-5 h-5 text-blue-400" />, text: "Especialistas" },
                { icon: <CheckCircle2 className="w-5 h-5 text-blue-400" />, text: "Garantia total" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 glass p-3 rounded-xl justify-center lg:justify-start">
                  {item.icon}
                  <span className="font-semibold text-slate-300 text-sm whitespace-nowrap">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 relative hidden lg:block">
            <div className="relative z-10 rounded-[40px] overflow-hidden border-4 border-white/10 shadow-2xl">
              <img 
                src="https://i.imgur.com/bfr3FVG.png" 
                alt="Equipe Desentupidora Barão" 
                className="w-full h-auto object-cover opacity-90 transition-opacity duration-500 hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600 rounded-full blur-[80px] opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400 rounded-full blur-[80px] opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
