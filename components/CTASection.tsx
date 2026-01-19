
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const CTASection: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent to-blue-900/20">
      <div className="container mx-auto max-w-4xl text-center glass p-10 md:p-20 rounded-[40px] border-blue-500/30">
        <h2 className="text-4xl md:text-6xl font-black mb-6">Não deixe o problema <span className="text-red-500">piorar.</span></h2>
        <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
          Fale agora com a Desentupidora Barão e resolva seu entupimento <span className="text-white font-bold">ainda hoje.</span>
        </p>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white text-2xl font-black px-12 py-6 rounded-2xl shadow-xl shadow-green-500/30 transition-all transform hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-8 h-8" />
          Resolver Agora no WhatsApp
        </a>
      </div>
    </section>
  );
};

export default CTASection;
