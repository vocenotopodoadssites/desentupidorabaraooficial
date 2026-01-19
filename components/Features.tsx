
import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-slate-900/30">
      <div className="container mx-auto max-w-6xl text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Por que nos <span className="text-gradient">escolher?</span></h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Compromisso com a qualidade e satisfação do cliente em cada atendimento.
        </p>
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 glass rounded-2xl">
              <div className="mb-6 bg-blue-500/10 p-4 rounded-2xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
