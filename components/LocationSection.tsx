
import React from 'react';
import { MapPin } from 'lucide-react';

const LocationSection: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="glass p-8 md:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border-blue-500/10">
          <div className="flex flex-col gap-4 text-center md:text-left">
            <h2 className="text-3xl font-bold">Região de Atendimento</h2>
            <p className="text-slate-400 text-lg max-w-lg">
              Atendemos toda a <span className="text-white font-bold underline decoration-blue-500">Grande São Paulo e região</span>, com deslocamento rápido até o local. Seja em casas, apartamentos ou comércios.
            </p>
          </div>
          <div className="bg-blue-600/10 p-10 rounded-full flex items-center justify-center animate-pulse">
            <MapPin className="w-16 h-16 text-blue-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
