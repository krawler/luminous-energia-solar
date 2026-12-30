export const WHATSAPP_CONFIG = {
  number: '5519000000000',
  defaultFloatingMessage:
    'Olá! Gostaria de solicitar um orçamento de energia solar com a Lumina Solar.',
};

export function buildWhatsAppUrl(messageText: string): string {
  const cleanNumber = WHATSAPP_CONFIG.number.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export type PropertyType = 'Residencial' | 'Comercial' | 'Manutenção';

export interface BenefitItem {
  id: string;
  icon: 'piggy-bank' | 'leaf' | 'trending-up' | 'zap';
  tone: 'primary' | 'secondary';
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    id: 'economia',
    icon: 'piggy-bank',
    tone: 'primary',
    title: 'Economia na conta de luz',
    description: 'Reduza seus gastos mensais com energia elétrica.',
  },
  {
    id: 'sustentabilidade',
    icon: 'leaf',
    tone: 'primary',
    title: 'Sustentabilidade',
    description: 'Produza energia limpa e renovável.',
  },
  {
    id: 'valorizacao',
    icon: 'trending-up',
    tone: 'secondary',
    title: 'Valorização do imóvel',
    description: 'Invista em uma melhoria que pode tornar seu imóvel mais atrativo.',
  },
  {
    id: 'autonomia',
    icon: 'zap',
    tone: 'primary',
    title: 'Autonomia energética',
    description: 'Gere parte da energia que você consome.',
  },
];

export interface ServiceItem {
  id: string;
  prefill: PropertyType;
  title: string;
  description: string;
  image: string;
  alt: string;
  indexLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residencial',
    prefill: 'Residencial',
    indexLabel: '01',
    title: 'Projetos residenciais',
    description: 'Sistemas dimensionados para o consumo de cada residência.',
    image: '/images/service_residential_1798648497293.jpg',
    alt: 'Telhado residencial com sistema de painéis solares fotovoltaicos em Campinas',
  },
  {
    id: 'comercial',
    prefill: 'Comercial',
    indexLabel: '02',
    title: 'Energia solar comercial',
    description: 'Projetos para empresas que desejam reduzir despesas operacionais.',
    image: '/images/service_commercial_1798648499387.jpg',
    alt: 'Cobertura de edifício comercial equipada com módulos fotovoltaicos',
  },
  {
    id: 'manutencao',
    prefill: 'Manutenção',
    indexLabel: '03',
    title: 'Manutenção de sistemas solares',
    description: 'Inspeção, limpeza e acompanhamento do desempenho dos equipamentos.',
    image: '/images/service_maintenance_1798648499945.jpg',
    alt: 'Técnico realizando inspeção e limpeza em módulos solares fotovoltaicos',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Solicite uma avaliação.',
    description:
      'Envie os dados do seu imóvel e da conta de energia para análise inicial.',
  },
  {
    number: '2',
    title: 'Receba um projeto personalizado.',
    description:
      'Dimensionamos a potência ideal, equipamentos e estimativa técnica.',
  },
  {
    number: '3',
    title: 'Agende a instalação.',
    description:
      'Nossa equipe executa a montagem segura com homologação junto à distribuidora.',
  },
  {
    number: '4',
    title: 'Acompanhe a geração de energia.',
    description:
      'Monitore a produção do seu sistema em tempo real pelo aplicativo.',
    highlight: true,
  },
];

export type ProjectCategory = 'todos' | 'residencial' | 'comercial';

export interface ProjectItem {
  id: string;
  category: 'residencial' | 'comercial';
  categoryLabel: string;
  title: string;
  fullTitle: string;
  location: string;
  caption: string;
  power: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'barao-geraldo',
    category: 'residencial',
    categoryLabel: 'Residencial',
    title: 'Residência em Barão Geraldo',
    fullTitle: 'Residência em Condomínio — Barão Geraldo',
    location: 'Campinas — SP',
    power: '7,2 kWp',
    caption: 'Exemplo ilustrativo de demonstração · Sistema residencial 7,2 kWp',
    image: '/images/hero_solar_home_1798648496692.jpg',
    alt: 'Instalação solar residencial ilustrativa em Barão Geraldo',
    objectPosition: 'object-right',
  },
  {
    id: 'distrito-industrial',
    category: 'comercial',
    categoryLabel: 'Comercial',
    title: 'Galpão Logístico Industrial',
    fullTitle: 'Galpão Logístico — Distrito Industrial',
    location: 'Campinas — SP',
    power: '65 kWp',
    caption: 'Exemplo ilustrativo de demonstração · Usina comercial 65 kWp',
    image: '/images/service_commercial_1798648499387.jpg',
    alt: 'Instalação solar comercial ilustrativa em galpão logístico',
    objectPosition: 'object-left-bottom',
  },
  {
    id: 'valinhos',
    category: 'residencial',
    categoryLabel: 'Residencial',
    title: 'Casa Térrea Contemporânea',
    fullTitle: 'Residência Térrea Moderna — Valinhos',
    location: 'Valinhos — SP',
    power: '5,6 kWp',
    caption: 'Exemplo ilustrativo de demonstração · Sistema residencial 5,6 kWp',
    image: '/images/service_residential_1798648497293.jpg',
    alt: 'Instalação solar residencial ilustrativa em Valinhos',
    objectPosition: 'object-center',
  },
  {
    id: 'cambui',
    category: 'comercial',
    categoryLabel: 'Comercial',
    title: 'Edifício Corporativo Cambuí',
    fullTitle: 'Edifício Corporativo — Cambuí',
    location: 'Campinas — SP',
    power: '32 kWp',
    caption: 'Exemplo ilustrativo de demonstração · Sistema comercial 32 kWp',
    image: '/images/about_inspection_1798648500474.jpg',
    alt: 'Inspeção de usina solar comercial em edifício corporativo no Cambuí',
    objectPosition: 'object-top',
  },
  {
    id: 'sousas',
    category: 'residencial',
    categoryLabel: 'Residencial',
    title: 'Residência Solar + Mobilidade',
    fullTitle: 'Casa Sustentável com Carregador EV — Sousas',
    location: 'Sousas, Campinas — SP',
    power: '10,4 kWp',
    caption: 'Exemplo ilustrativo de demonstração · Sistema residencial 10,4 kWp',
    image: '/images/service_maintenance_1798648499945.jpg',
    alt: 'Manutenção técnica e inspeção de sistema solar residencial em Sousas',
    objectPosition: 'object-center',
  },
  {
    id: 'indaiatuba',
    category: 'comercial',
    categoryLabel: 'Comercial',
    title: 'Varejo com Carport Solar',
    fullTitle: 'Estacionamento Solar de Varejo — Indaiatuba',
    location: 'Indaiatuba — SP',
    power: '48 kWp',
    caption: 'Exemplo ilustrativo de demonstração · Carport solar comercial 48 kWp',
    image: '/images/project_solar_carport_1798648499176.jpg',
    alt: 'Estacionamento solar comercial ilustrativo com carregador elétrico em Indaiatuba',
    objectPosition: 'object-center',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ricardo',
    quote:
      'Desde a visita técnica até a homologação, tudo foi explicado com clareza. Hoje acompanhamos a geração diária pelo aplicativo com muita tranquilidade.',
    author: 'Ricardo Almeida',
    context: 'Cliente residencial · Campinas (Exemplo)',
  },
  {
    id: 'camila',
    quote:
      'Nossa clínica tinha alto gasto com climatização no horário comercial. O projeto sob medida ajudou a tornar os custos operacionais muito mais previsíveis.',
    author: 'Camila Ferreira',
    context: 'Cliente comercial · Valinhos (Exemplo)',
  },
  {
    id: 'eduardo',
    quote:
      'Contratamos a manutenção preventiva e limpeza dos módulos. A equipe foi pontual, organizada e entregou um relatório técnico completo.',
    author: 'Eduardo Santos',
    context: 'Comércio varejista · Indaiatuba (Exemplo)',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'custo',
    question: 'Quanto custa instalar energia solar?',
    answer:
      'O valor depende do consumo médio mensal, do tipo de cobertura, da infraestrutura elétrica e da potência necessária. Após uma avaliação técnica, apresentamos um orçamento detalhado para o seu imóvel.',
  },
  {
    id: 'tempo',
    question: 'Quanto tempo leva a instalação?',
    answer:
      'Em residências, a montagem física costuma levar poucos dias após a aprovação do projeto. O prazo total inclui ainda o processo de vistoria e homologação junto à concessionária de energia local.',
  },
  {
    id: 'nublado',
    question: 'Posso instalar energia solar em dias nublados?',
    answer:
      'Sim. Os módulos fotovoltaicos utilizam a radiação solar difusa e continuam gerando energia em dias nublados, embora com intensidade menor do que em dias de céu aberto.',
  },
  {
    id: 'manutencao',
    question: 'É necessário fazer manutenção?',
    answer:
      'Sim, recomenda-se limpeza periódica dos módulos conforme o nível de poeira da região e inspeções preventivas nas conexões e inversores para preservar o bom desempenho do sistema.',
  },
  {
    id: 'funcionamento',
    question: 'Como funciona a geração de energia solar?',
    answer:
      'Os painéis captam a luz do sol e geram energia em corrente contínua. O inversor converte essa energia para corrente alternada, compatível com os equipamentos do imóvel e com a rede elétrica.',
  },
  {
    id: 'empresas',
    question: 'A instalação é indicada para empresas?',
    answer:
      'Sim. Pequenos, médios e grandes negócios costumam ter maior consumo durante o horário comercial, o que favorece o aproveitamento da energia gerada durante o dia.',
  },
];
