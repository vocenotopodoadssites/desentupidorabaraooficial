
import React from 'react';
import { 
  UserCheck, 
  Wrench, 
  Clock,
  DollarSign,
  Award
} from 'lucide-react';
import { ServiceItem, FeatureItem } from './types';

export const WHATSAPP_NUMBER = '5511985339433';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá,%20vim%20pelo%20site%20e%20preciso%20de%20um%20desentupimento%20urgente.`;
export const EMAIL = 'baraodesenrupidora@gmail.com';

// Fotos temáticas oficiais para os serviços
export const SERVICES: (ServiceItem & { image: string })[] = [
  {
    title: 'Desentupimento de Pias',
    description: 'Eliminamos gorduras e resíduos que impedem o escoamento ideal.',
    icon: '🚰',
    image: 'https://i.imgur.com/RDoBBdr.png'
  },
  {
    title: 'Desentupimento de Ralos',
    description: 'Solução rápida para ralos obstruídos em banheiros e áreas externas.',
    icon: '🚿',
    image: 'https://i.imgur.com/JcT9t3q.png'
  },
  {
    title: 'Vasos Sanitários',
    description: 'Remoção de obstruções com equipamentos que não danificam a louça.',
    icon: '🚽',
    image: 'https://i.imgur.com/xyl7QUb.png'
  },
  {
    title: 'Caixas de Gordura',
    description: 'Limpeza técnica completa para evitar refluxos e odores desagradáveis.',
    icon: '🧼',
    image: 'https://i.imgur.com/eTIm6qA.png'
  },
  {
    title: 'Desentupimento Geral',
    description: 'Redes de esgoto, colunas prediais e tubulações industriais.',
    icon: '🏗️',
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=600'
  }
];

export const FEATURES: FeatureItem[] = [
  {
    title: 'Atendimento Rápido',
    description: 'Chegamos ao local rapidamente para resolver sua emergência.',
    icon: <Clock className="w-8 h-8 text-blue-400" />
  },
  {
    title: 'Preço Justo',
    description: 'Orçamentos transparentes e competitivos, sem surpresas.',
    icon: <DollarSign className="w-8 h-8 text-blue-400" />
  },
  {
    title: 'Técnicos Experientes',
    description: 'Equipe altamente treinada e uniformizada para sua segurança.',
    icon: <UserCheck className="w-8 h-8 text-blue-400" />
  },
  {
    title: 'Equipamentos Modernos',
    description: 'Tecnologia de ponta que resolve o problema sem quebrar nada.',
    icon: <Wrench className="w-8 h-8 text-blue-400" />
  },
  {
    title: 'Serviço Garantido',
    description: 'Oferecemos garantia total em todos os serviços prestados.',
    icon: <Award className="w-8 h-8 text-blue-400" />
  }
];