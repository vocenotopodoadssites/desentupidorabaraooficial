
import React from 'react';
import { CircleAlert, CheckCircle2 } from 'lucide-react';

const ProblemSolution: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass p-8 md:p-12 rounded-3xl border-red-500/20">
            <div className="bg-red-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <CircleAlert className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-3xl font-bold mb-4">O Problema</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Entupimentos causam mau cheiro, transtornos e podem gerar danos maiores se não forem resolvidos rapidamente. 
              <span className="block mt-4 text-red-400 font-semibold">Quanto mais tempo você espera, maior pode ser o prejuízo na sua estrutura hidráulica.</span>
            </p>
          </div>

          <div className="glass p-8 md:p-12 rounded-3xl border-blue-500/20">
            <div className="bg-blue-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-blue-500" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gradient">A Solução</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              A <span className="text-white font-bold">Desentupidora Barão</span> atua com equipamentos modernos e técnicas eficientes para eliminar qualquer tipo de entupimento, <span className="text-blue-400">sem quebra-quebra</span> e com total segurança para sua casa ou comércio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
