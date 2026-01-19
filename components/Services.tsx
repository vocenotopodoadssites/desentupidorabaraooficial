
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Nossos <span className="text-gradient">Serviços</span></h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Equipamentos modernos que removem obstruções sem danificar sua estrutura.
        </p>
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <div 
              key={idx} 
              className="group glass rounded-3xl overflow-hidden transition-all duration-300 hover:bg-blue-600/5 border-transparent hover:border-blue-500/30 flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white p-2 rounded-xl text-2xl shadow-lg">
                  {service.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
