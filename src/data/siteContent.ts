export type PracticeCategory = 'imobiliario' | 'patrimonial' | 'familia';

export interface PracticeArea {
  id: string;
  roman: string;
  title: string;
  shortTitle: string;
  category: PracticeCategory;
  categoryLabel: string;
  summary: string;
  overview: string;
  situations: string[];
  pathways: string[];
  whatsappTopic: string;
  featured?: boolean;
}

export interface LegalArticle {
  id: string;
  date: string;
  category: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaways: string[];
  whatsappTopic: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  firmName: 'Juliani Soares Advocacia',
  firmShort: 'Juliani Soares',
  firmTagline: 'Advocacia Imobiliária & Patrimonial',
  attorneyName: 'Dra. Juliani Soares',
  attorneyRole: 'Advogada Fundadora · Especialista em Direito Imobiliário e Patrimonial',
  /** Atualize aqui o número da OAB/SC quando desejar exibir a inscrição completa */
  oabLabel: 'OAB/SC',
  phoneDisplay: '+55 (47) 99293-7200',
  phoneHref: 'tel:+5547992937200',
  whatsappDigits: '5547992937200',
  /** Atualize aqui o e-mail institucional quando definido */
  email: 'contato@julianisoares.adv.br',
  /** Atualize aqui o perfil do Instagram quando definido (deixe vazio para ocultar) */
  instagramUrl: '',
  /** Defina como true no futuro caso o escritório volte a atender em endereço físico */
  showPhysicalOffice: false,
  addressLine1: 'Atendimento 100% Online',
  addressLine2: 'Atuação em Porto Belo, Costa Esmeralda/SC e todo o Brasil',
  regionLabel: 'Porto Belo · Costa Esmeralda · Online',
  officeHours: [
    { days: 'Segunda a Sexta-feira', hours: '09h às 12h · 13h30 às 18h' },
    { days: 'Modalidade', hours: 'Atendimento 100% digital por WhatsApp e videoconferência' },
  ],
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Jos%C3%A9+Guerreiro+Filho,+264+-+Centro,+Porto+Belo+-+SC,+88210-000',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=R.+Jos%C3%A9+Guerreiro+Filho,+264+-+Centro,+Porto+Belo+-+SC,+88210-000&output=embed',
  googleRating: '5.0',
  defaultWhatsappMessage:
    'Olá, Dra. Juliani! Gostaria de agendar uma consulta sobre regularização de imóveis ou direito patrimonial.',
};

export function buildWhatsappUrl(customMessage?: string): string {
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'O Escritório', href: '#escritorio' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Conteúdo', href: '#conteudo' },
  { label: 'Contato', href: '#contato' },
  { label: 'FAQ', href: '#faq' },
];

export const INSTITUTIONAL_PILLARS = [
  {
    number: '01',
    title: 'Missão',
    text: 'Conduzir soluções jurídicas precisas e ágeis para regularizar imóveis, proteger patrimônios familiares e garantir tranquilidade documental com atendimento direto e transparente.',
  },
  {
    number: '02',
    title: 'Visão',
    text: 'Ser referência em advocacia imobiliária, registral e sucessória em Porto Belo e no Litoral Catarinense, reconhecida pelo rigor técnico e pela resolutividade em cartório e nos tribunais.',
  },
  {
    number: '03',
    title: 'Valores',
    text: 'Ética irrestrita, diagnóstico honesto de prazos e riscos, condução pessoal pela titular do escritório e excelência técnica em cada escritura, registro ou defesa patrimonial.',
  },
];

export const PRACTICE_CATEGORIES: { id: 'all' | PracticeCategory; label: string }[] = [
  { id: 'all', label: 'Todas as Áreas' },
  { id: 'imobiliario', label: 'Imobiliário & Registral' },
  { id: 'patrimonial', label: 'Patrimonial & Tributário' },
  { id: 'familia', label: 'Sucessório & Família' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'usucapiao',
    roman: 'I',
    title: 'Usucapião Judicial & Extrajudicial',
    shortTitle: 'Usucapião',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    featured: true,
    summary:
      'Obtenção da propriedade definitiva e abertura de matrícula para imóveis urbanos e rurais com agilidade em cartório ou pela via judicial.',
    overview:
      'Estruturamos toda a cadeia probatória de posse, ata notarial, planta georreferenciada com ART e notificações de confrontantes para transformar a posse consolidada em propriedade registrada com segurança jurídica.',
    situations: [
      'Imóveis adquiridos apenas por contrato de gaveta ou cessão de posse antiga',
      'Terrenos urbanos ou costeiros ocupados há anos sem escritura definitiva',
      'Regularização em cartório via Usucapião Extrajudicial (mais célere)',
      'Imóveis de herança antiga cuja matrícula permanece em nome de terceiros',
    ],
    pathways: ['Extrajudicial em Cartório (6 a 18 meses)', 'Via Judicial Estratégica', 'Adjudicação Compulsória'],
    whatsappTopic: 'usucapião judicial ou extrajudicial',
  },
  {
    id: 'regularizacao',
    roman: 'II',
    title: 'Regularização de Imóveis',
    shortTitle: 'Regularização Imobiliária',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    featured: true,
    summary:
      'Solução completa para imóveis sem habite-se, sem matrícula individualizada ou com pendências registrais e municipais no Litoral Catarinense.',
    overview:
      'Um imóvel irregular perde até 35% do valor de mercado e impede financiamento ou venda segura. Atuamos junto à prefeitura, tabelionatos e Registro de Imóveis para destravar averbações, escrituras e certidões.',
    situations: [
      'Averbação de construção, demolição e regularização de habite-se',
      'Adjudicação compulsória extrajudicial quando o vendedor faleceu ou desapareceu',
      'Superação de notas devolutivas e exigências de Cartório de Registro de Imóveis',
      'Due diligence completa antes da compra de terrenos ou imóveis de alto padrão',
    ],
    pathways: ['Diagnóstico Registral Completo', 'Prefeitura & Cartórios de SC', 'Averbações e Escrituras'],
    whatsappTopic: 'regularização de imóvel',
  },
  {
    id: 'retificacao',
    roman: 'III',
    title: 'Retificação de Área & Desmembramento',
    shortTitle: 'Retificação & Desmembramento',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    summary:
      'Correção de metragens divergentes na matrícula, unificação de lotes, desmembramento e estruturação documental de terrenos.',
    overview:
      'Atuação integrada com engenheiros e topógrafos para adequar a descrição tabular à realidade física do terreno, viabilizando incorporações, vendas fracionadas e aprovação de projetos construtivos.',
    situations: [
      'Divergência entre a metragem real do terreno e os dados da matrícula',
      'Desmembramento de lotes para venda independente ou partilha familiar',
      'Unificação (remembramento) de terrenos contíguos para empreendimentos',
      'Instituição de condomínio edilício e especificação de unidades autônomas',
    ],
    pathways: ['Retificação Administrativa', 'Georreferenciamento & Anuências', 'Registro Imobiliário'],
    whatsappTopic: 'retificação de área ou desmembramento de terreno',
  },
  {
    id: 'planejamento-patrimonial',
    roman: 'IV',
    title: 'Planejamento Patrimonial',
    shortTitle: 'Planejamento Patrimonial',
    category: 'patrimonial',
    categoryLabel: 'Patrimonial & Tributário',
    featured: true,
    summary:
      'Proteção de bens familiares, estruturação de holdings patrimoniais e organização sucessória para prevenção de conflitos e eficiência tributária.',
    overview:
      'Desenhamos arquiteturas jurídicas sob medida para famílias e investidores imobiliários preservarem o patrimônio construído, evitando a dilapidação por inventários morosos ou tributação excessiva.',
    situations: [
      'Constituição e governança de holdings patrimoniais e imobiliárias',
      'Doação de imóveis com reserva de usufruto e cláusulas protetivas',
      'Organização sucessória para investidores com múltiplos imóveis em SC',
      'Acordos familiares e prevenção de litígios entre herdeiros',
    ],
    pathways: ['Holdings Familiares', 'Doação com Usufruto', 'Governança Sucessória'],
    whatsappTopic: 'planejamento patrimonial e proteção de bens',
  },
  {
    id: 'tributos-imobiliarios',
    roman: 'V',
    title: 'Tributos Imobiliários (IPTU · ITBI · ITCMD)',
    shortTitle: 'Tributos Imobiliários',
    category: 'patrimonial',
    categoryLabel: 'Patrimonial & Tributário',
    summary:
      'Análise técnica, revisão de base de cálculo e defesa administrativa ou judicial contra cobranças indevidas na transferência e posse de imóveis.',
    overview:
      'Avaliamos lançamentos fiscais com rigor técnico para impedir cobranças acima do valor legal de mercado em operações de compra e venda, integralização de capital, doações e inventários.',
    situations: [
      'Revisão de ITBI cobrado sobre valor arbitrado acima do valor real da transação',
      'Análise de imunidade de ITBI na integralização de imóveis em holding',
      'Defesa e planejamento de alíquotas e base de cálculo de ITCMD em SC',
      'Revisão de lançamentos indevidos de IPTU e restituição de valores pagos a maior',
    ],
    pathways: ['Defesa Administrativa', 'Mandado de Segurança Tributário', 'Restituição de Indébito'],
    whatsappTopic: 'tributos imobiliários (IPTU, ITBI ou ITCMD)',
  },
  {
    id: 'inventario',
    roman: 'VI',
    title: 'Inventário & Partilha',
    shortTitle: 'Inventário & Partilha',
    category: 'familia',
    categoryLabel: 'Sucessório & Família',
    summary:
      'Condução ágil e sensível de inventários extrajudiciais em cartório e judiciais, com regularização simultânea das matrículas e economia fiscal.',
    overview:
      'Cuidamos de toda a tramitação sucessória — do levantamento patrimonial e cálculo do ITCMD ao registro final dos imóveis em nome dos herdeiros — reduzindo burocracias, multas e desgastes familiares.',
    situations: [
      'Inventário extrajudicial em cartório concluído por escritura pública',
      'Regularização de bens imóveis deixados sem escritura dentro do inventário',
      'Sobrepartilha de bens descobertos posteriormente ou venda de imóvel durante o inventário',
      'Inventário judicial com estratégia focada em celeridade e acordo entre partes',
    ],
    pathways: ['Cartório (Extrajudicial)', 'Via Judicial', 'Regularização de Matrículas Herdadas'],
    whatsappTopic: 'inventário e partilha de bens',
  },
  {
    id: 'familia',
    roman: 'VII',
    title: 'Divórcio & Direito de Família',
    shortTitle: 'Divórcio & Família',
    category: 'familia',
    categoryLabel: 'Sucessório & Família',
    summary:
      'Resolução criteriosa de divórcios consensuais e litigiosos, partilha patrimonial complexa, pactos antenupciais e acordos familiares estratégicos.',
    overview:
      'Atendimento reservado, humano e técnico para proteger o patrimônio e o equilíbrio familiar em momentos de transição, com foco especial na divisão correta de bens imóveis e empresas.',
    situations: [
      'Divórcio consensual em cartório com partilha imediata de imóveis',
      'Reconhecimento e dissolução de união estável com apuração patrimonial',
      'Pactos antenupciais e contratos de convivência para proteção preventiva',
      'Divórcios litigiosos envolvendo imóveis financiados ou em construção',
    ],
    pathways: ['Divórcio Extrajudicial', 'Mediação & Acordos', 'Atuação Contenciosa'],
    whatsappTopic: 'divórcio ou direito de família',
  },
  {
    id: 'contratos',
    roman: 'VIII',
    title: 'Análise & Elaboração de Contratos',
    shortTitle: 'Contratos Imobiliários',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    summary:
      'Elaboração e revisão rigorosa de contratos de compra e venda, permuta, locação, cessão de direitos e distrato com construtoras.',
    overview:
      'Antes de assinar um compromisso de alto valor no litoral catarinense, blindamos cada cláusula e auditamos certidões do imóvel e dos vendedores para eliminar riscos ocultos.',
    situations: [
      'Revisão de contratos de compra e venda de imóveis prontos ou na planta',
      'Contratos de permuta de terreno por área construída com garantias reais',
      'Análise de risco (due diligence) de certidões pessoais e matriculares',
      'Contratos de locação comercial, residencial e temporada com segurança jurídica',
    ],
    pathways: ['Elaboração Sob Medida', 'Auditoria de Cláusulas', 'Due Diligence Preventiva'],
    whatsappTopic: 'análise ou elaboração de contrato imobiliário',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Triagem & Análise Documental',
    description:
      'Você compartilha os dados básicos do imóvel ou da situação familiar. Analisamos matrículas, contratos, certidões e o histórico registral com sigilo absoluto.',
    deliverable: 'Levantamento de pendências e viabilidade inicial',
  },
  {
    number: '02',
    title: 'Diagnóstico Estratégico',
    description:
      'Apresentamos um plano jurídico objetivo — priorizando a via extrajudicial em cartório sempre que cabível — com estimativa honesta de prazos, custas e tributos.',
    deliverable: 'Roteiro técnico claro antes de qualquer passo',
  },
  {
    number: '03',
    title: 'Execução & Registro Definitivo',
    description:
      'Conduzimos cada requerimento junto a tabelionatos, Registro de Imóveis, prefeitura ou Judiciário, com acompanhamento direto da Dra. Juliani até a entrega da escritura ou sentença.',
    deliverable: 'Patrimônio regularizado e segurança jurídica plena',
  },
];

export const LEGAL_ARTICLES: LegalArticle[] = [
  {
    id: 'usucapiao-extrajudicial-sc',
    date: 'Outubro · 2026',
    category: 'Regularização Imobiliária',
    readTime: '4 min de leitura',
    author: 'Dra. Juliani Soares',
    title: 'Usucapião extrajudicial em Santa Catarina: quando é possível obter a escritura direto em cartório',
    excerpt:
      'Entenda os requisitos da posse mansa, a função da ata notarial e como a via extrajudicial reduz drasticamente o tempo de regularização de imóveis urbanos e costeiros.',
    paragraphs: [
      'No Litoral Catarinense — especialmente em municípios de forte valorização imobiliária como Porto Belo, Bombinhas e Itapema — é comum encontrar imóveis adquiridos há décadas apenas por contrato particular de compra e venda ou cessão de posse, sem matrícula individualizada.',
      'Desde a entrada em vigor do Código de Processo Civil de 2015 e as atualizações promovidas pelo Conselho Nacional de Justiça (CNJ), a usucapião extrajudicial tornou-se o caminho mais célere e previsível para converter a posse consolidada em propriedade plena diretamente no Cartório de Registro de Imóveis.',
      'O procedimento inicia-se com o levantamento técnico-documental: comprovação do tempo de posse (contas de consumo, carnês de IPTU, contratos antigos e declarações), elaboração de planta e memorial descritivo assinados por profissional habilitado com ART/RRT e lavratura da Ata Notarial em Tabelionato de Notas.',
      'Quando bem instruído desde a origem, o pedido evita notas devolutivas sucessivas e permite que o proprietário regularize seu patrimônio em uma fração do tempo de um processo judicial tradicional — liberando o imóvel para venda segura, financiamento bancário e sucessão familiar sem entraves.',
    ],
    keyTakeaways: [
      'É indispensável a assistência de advogado especializado em Direito Imobiliário e Registral.',
      'O silêncio dos confrontantes devidamente notificados é interpretado como concordância na legislação atual.',
      'A soma do tempo de posse dos antigos possuidores (acessio possessionis) pode viabilizar o pedido mesmo em aquisições recentes.',
    ],
    whatsappTopic: 'usucapião extrajudicial em cartório',
  },
  {
    id: 'itbi-itcmd-planejamento-litoral-sc',
    date: 'Setembro · 2026',
    category: 'Tributos & Sucessão',
    readTime: '5 min de leitura',
    author: 'Dra. Juliani Soares',
    title: 'ITBI e ITCMD na compra de imóveis e inventários: como evitar cobranças acima do valor legal',
    excerpt:
      'Decisões consolidam limites para o arbitramento fiscal pelos municípios e reforçam a importância do planejamento antecipado na transferência patrimonial.',
    paragraphs: [
      'A valorização acelerada dos imóveis em Porto Belo e região frequentemente faz com que compradores e herdeiros se deparem com guias de ITBI ou ITCMD calculadas sobre bases fiscais desproporcionais ou desatualizadas em relação à natureza real da operação.',
      'No caso do ITBI, o Superior Tribunal de Justiça (STJ) firmou entendimento vinculante (Tema 1.113) de que a base de cálculo deve corresponder ao valor efetivo da transação declarada pelo contribuinte — presumidamente de boa-fé — não podendo o município impor unilateralmente um valor de referência prévio sem processo administrativo regular.',
      'Já no âmbito sucessório, o planejamento prévio por meio de inventário extrajudicial bem estruturado, revisão de avaliações venais e instrumentos como doação com reserva de usufruto ou holding patrimonial permite organizar a transmissão de bens dentro da lei, evitando multas por atraso e custos judiciais desnecessários.',
      'Uma revisão tributária preventiva antes do recolhimento da guia costuma representar economia expressiva e garante a lavratura da escritura com plena regularidade fiscal.',
    ],
    keyTakeaways: [
      'A base de cálculo do ITBI não pode ser arbitrada unilateralmente acima do valor real da venda (Tema 1.113 do STJ).',
      'Em inventários extrajudiciais consensuais, a agilidade evita multas de ITCMD e bloqueio de bens.',
      'Valores de ITBI recolhidos a maior nos últimos 5 anos podem ser analisados para eventual restituição.',
    ],
    whatsappTopic: 'revisão de ITBI, ITCMD ou planejamento sucessório',
  },
  {
    id: 'imovel-sem-matricula-porto-belo',
    date: 'Agosto · 2026',
    category: 'Direito Imobiliário',
    readTime: '4 min de leitura',
    author: 'Dra. Juliani Soares',
    title: 'Imóvel sem escritura ou sem habite-se em Porto Belo: qual o melhor caminho jurídico para regularizar',
    excerpt:
      'Adjudicação compulsória extrajudicial, usucapião ou retificação registral: saiba como o diagnóstico da matrícula define a rota mais segura e econômica.',
    paragraphs: [
      'A frase "quem não registra não é dono" sintetiza uma regra literal do Código Civil brasileiro: enquanto a transferência não é levada à matrícula no Cartório de Registro de Imóveis, o comprador permanece exposto a penhoras de antigos proprietários, conflitos sucessórios e forte desvalorização comercial.',
      'Contudo, nem todo imóvel irregular exige usucapião. Quando existe um contrato quitado com o proprietário registral — mas o vendedor se recusa a outorgar escritura, faleceu ou encerrou a empresa construtora — a Adjudicação Compulsória Extrajudicial pode resolver a titulação de forma ainda mais direta.',
      'Em outros cenários, o entrave está na divergência de medidas do lote ou na ausência de averbação da edificação (habite-se e CND de obra). Cada caso exige uma leitura minuciosa da cadeia dominial do registro imobiliário local antes de definir o protocolo.',
      'Regularizar o imóvel não é apenas uma formalidade burocrática: é a medida mais eficaz para destravar liquidez, valorizar o metro quadrado e assegurar que a família receba um patrimônio líquido e incontestável.',
    ],
    keyTakeaways: [
      'A análise da matrícula atualizada e da cadeia de contratos define se o caso é de adjudicação, usucapião ou averbação.',
      'Imóveis regularizados atingem valorização imediata e aceitam financiamento imobiliário.',
      'Todo o diagnóstico documental pode ser iniciado à distância para proprietários residentes fora de SC.',
    ],
    whatsappTopic: 'regularização de imóvel sem escritura ou sem habite-se',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'marcelo',
    quote:
      'Resolveu a regularização do nosso terreno que estava parada há anos. Transparência total em cada etapa.',
    author: 'Marcelo A.',
    context: 'Regularização Fundiária · Porto Belo/SC',
  },
  {
    id: 'patricia',
    quote:
      'Inventário concluído em cartório muito mais rápido do que esperávamos, com economia real de impostos.',
    author: 'Patrícia L.',
    context: 'Inventário Extrajudicial & Sucessão',
  },
  {
    id: 'rodrigo',
    quote:
      'Atendimento humano e técnico. Explicou cada documento e cumpriu todos os prazos combinados.',
    author: 'Rodrigo M.',
    context: 'Assessoria Imobiliária & Contratos',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Quanto tempo demora uma Usucapião em Cartório?',
    answer:
      'A usucapião extrajudicial costuma levar de 6 a 18 meses, variando conforme a complexidade documental, a emissão de planta e ART, e o prazo de resposta dos confrontantes. Realizamos uma triagem inicial criteriosa para apresentar a estimativa realista do seu imóvel.',
  },
  {
    id: 'faq-2',
    question: 'Como regularizar um imóvel sem escritura em Porto Belo?',
    answer:
      'Analisamos a origem da posse, a cadeia de contratos e a matrícula existente no Registro de Imóveis. A partir desse diagnóstico, indicamos a rota mais segura e célere: adjudicação compulsória extrajudicial, usucapião em cartório ou regularização administrativa junto à prefeitura e ao cartório.',
  },
  {
    id: 'faq-3',
    question: 'Como economizar de forma legal no pagamento do ITCMD e do ITBI?',
    answer:
      'Com planejamento tributário e sucessório antecipado é possível verificar a base de cálculo correta, afastar arbitramentos indevidos, aplicar isenções previstas em lei e evitar multas. Também analisamos casos de restituição de valores pagos a maior.',
  },
  {
    id: 'faq-4',
    question: 'É possível fazer Inventário em Cartório (Extrajudicial)?',
    answer:
      'Sim. Quando há consenso entre os herdeiros quanto à partilha, o inventário extrajudicial é lavrado por escritura pública em cartório, oferecendo prazo e custos significativamente menores do que o trâmite judicial tradicional.',
  },
  {
    id: 'faq-5',
    question: 'Como funciona o atendimento 100% online para imóveis em Porto Belo e região?',
    answer:
      'Todo o atendimento é realizado com agilidade e sigilo por videoconferência e WhatsApp, com assinaturas digitais válidas juridicamente. Cuidamos dos trâmites junto aos cartórios de registro de imóveis, tabelionatos e prefeituras de Porto Belo e do Litoral Catarinense — inclusive para proprietários que moram em outras cidades ou no exterior.',
  },
  {
    id: 'faq-6',
    question: 'Tenho apenas um “contrato de gaveta”. Corro risco de perder meu imóvel?',
    answer:
      'O contrato particular sem registro na matrícula não transfere formalmente a propriedade e deixa o imóvel vulnerável a dívidas ou falecimento do antigo dono. A boa notícia é que existem instrumentos jurídicos eficazes para regularizar definitivamente essa aquisição — quanto antes iniciar o diagnóstico, menor o risco.',
  },
];
