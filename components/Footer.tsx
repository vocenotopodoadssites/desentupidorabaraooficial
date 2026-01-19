
import React from 'react';
import { Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { EMAIL, WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-800 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gradient">Desentupidora Barão</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Sua parceira de confiança para soluções hidráulicas em toda a Grande São Paulo. Atendimento 24 horas.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contatos</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-blue-500" />
                (11) 98533-9433
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-blue-500" />
                {EMAIL}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Nosso Diferencial</h4>
            <div className="flex flex-wrap gap-2">
              {["Atendimento rápido", "Serviço garantido", "Profissionais qualificados", "Preço Justo"].map((tag, i) => (
                <span key={i} className="bg-slate-900 text-slate-300 text-sm px-3 py-1 rounded-full border border-slate-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Desentupidora Barão. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
