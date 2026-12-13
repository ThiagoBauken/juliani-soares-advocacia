export interface PracticeArea {
  id: string;
  numeral: string;
  category: 'imobiliario' | 'patrimonial' | 'familia';
  categoryLabel: string;
  title: string;
  shortDescription: string;
  modality: string;
  overview: string;
  situations: string[];
  pathways: string[];
  initialDocs: string[];
  whatsappTopic: string;
}

export interface LegalArticle {
  id: string;
  date: string;
  category: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  paragraphs: {
    heading?: string;
    body: string;
  }[];
  keyTakeaway: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Configuração central do escritório.
 * Campos opcionais como OAB, e-mail e Instagram podem ser preenchidos
 * aqui em um único lugar e atualizam automaticamente todo o site.
 */
export const siteConfig = {
  firmName: 'Juliani Soares Advocacia',
  shortName: 'Juliani Soares',
  tagline: 'Advocacia Imobiliária & Patrimonial',
  attorneyName: 'Dra. Juliani Soares',
  attorneyRole: 'Advogada Titular · Fundadora',
  oabLabel: 'OAB/SC', // Ex.: 'OAB/SC 00.000' — atualize com o número definitivo
  regionLabel: 'Porto Belo · Litoral Catarinense',
  phoneDisplay: '+55 47 99293-7200',
  phoneDigits: '5547992937200',
  email: '', // Ex.: 'contato@julianisoares.adv.br' (oculto automaticamente se vazio)
  instagramUrl: '', // Ex.: 'https://instagram.com/julianisoares.adv' (oculto se vazio)
  officeHours: {
    weekdays: 'Segunda a Sexta · 09h às 18h',
    note: 'Atendimento presencial mediante agendamento e consultoria online para todo o Brasil.',
  },
  address: {
    street: 'R. José Guerreiro Filho, 264 — Sala 04',
    district: 'Centro, Porto Belo — SC',
    cep: 'CEP 88210-000',
    full: 'R. José Guerreiro Filho, 264 — Sala 04, Centro, Porto Belo — SC, CEP 88210-000',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=R.+Jos%C3%A9+Guerreiro+Filho,+264+-+Centro,+Porto+Belo+-+SC,+88210-000',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=R.+Jos%C3%A9+Guerreiro+Filho,+264,+Centro,+Porto+Belo+-+SC,+88210-000&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  defaultWhatsappMessage:
    'Olá, Dra. Juliani! Gostaria de agendar uma consulta sobre regularização de imóveis/direito patrimonial.',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? siteConfig.defaultWhatsappMessage;
  return `https://wa.me/${siteConfig.phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const navLeft = [
  { label: 'Início', href: '#inicio' },
  { label: 'O Escritório', href: '#escritorio' },
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Método', href: '#metodo' },
];

export const navRight = [
  { label: 'Conteúdo', href: '#conteudo' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

export const manifestoPillars = [
  {
    title: 'Missão',
    text: 'Prestar assessoria jurídica imobiliária, tributária e sucessória com excelência técnica, celeridade documental e transparência absoluta — destravando burocracias para que famílias e investidores usufruam plenamente de seu patrimônio.',
  },
  {
    title: 'Visão',
    text: 'Consolidar-se como referência em regularização de imóveis e proteção patrimonial em Porto Belo e na Costa Esmeralda, reconhecida pelo rigor registral, previsibilidade e atendimento pessoal de alto padrão.',
  },
  {
    title: 'Valores',
    text: 'Ética inegociável, precisão técnica nos cartórios e no Judiciário, comunicação direta e honesta sobre prazos e riscos, discrição e cuidado genuíno com a história patrimonial de cada cliente.',
  },
];

export const practiceAreas: PracticeArea[] = [
  {
    id: 'usucapiao',
    numeral: 'I',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    title: 'Usucapião Judicial & Extrajudicial',
    shortDescription:
      'Obtenção da propriedade definitiva e escritura de imóveis urbanos e rurais com agilidade em cartório ou via judicial.',
    modality: 'Extrajudicial (Cartório) & Judicial',
    overview:
      'Conduzimos integralmente o procedimento de usucapião — desde a análise da cadeia possessória e coordenação técnica de planta/memorial descritivo até a lavratura da ata notarial e o registro definitivo na matrícula do Cartório de Registro de Imóveis.',
    situations: [
      'Imóveis adquiridos há anos apenas por contrato de gaveta ou cessão de direitos possessórios.',
      'Terrenos urbanos ou casas no Litoral Catarinense sem matrícula individualizada ou com antigo proprietário falecido/desaparecido.',
      'Imóveis de herança ocupados com exclusividade sem possibilidade de inventário consensual.',
      'Necessidade de regularização para venda financiada, construção ou valorização patrimonial.',
    ],
    pathways: [
      'Usucapião Extrajudicial diretamente no Cartório de Notas e Registro de Imóveis (Lei 13.105/2015).',
      'Ação Judicial de Usucapião (Extraordinária, Ordinária, Especial Urbana ou Familiar) quando há litígio ou óbice registral.',
    ],
    initialDocs: [
      'Contratos antigos, recibos de compra ou cessão de posse',
      'Carnês de IPTU, contas de água/energia e comprovantes históricos de posse',
      'Certidão atualizada da matrícula (se houver) ou inscrição imobiliária municipal',
    ],
    whatsappTopic: 'usucapião judicial ou extrajudicial',
  },
  {
    id: 'regularizacao',
    numeral: 'II',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    title: 'Regularização de Imóveis',
    shortDescription:
      'Solução definitiva para imóveis sem habite-se, sem matrícula ou com pendências documentais no Litoral Catarinense.',
    modality: 'Cartorária, Municipal & Judicial',
    overview:
      'Diagnosticamos a real situação jurídica do imóvel junto à Prefeitura e ao Cartório de Registro de Imóveis, estruturando o roteiro mais seguro e econômico para transformar a posse ou construção irregular em patrimônio plenamente escriturado e valorizado.',
    situations: [
      'Imóveis construídos sem averbação de obra, sem habite-se ou em desacordo com a matrícula.',
      'Adjudicação compulsória extrajudicial quando o vendedor quitado se recusa ou não pode assinar a escritura.',
      'Cancelamento de ônus antigos, hipotecas quitadas não baixadas ou bloqueios registrais.',
      'Regularização fundiária (REURB) e adequação documental para investidores e incorporadores.',
    ],
    pathways: [
      'Adjudicação Compulsória Extrajudicial em Cartório (Lei 14.382/2022).',
      'Regularização administrativa junto à Prefeitura, Receita Federal (CND de obra) e Registro de Imóveis.',
    ],
    initialDocs: [
      'Matrícula atualizada ou transcrição do imóvel',
      'Contrato de compra e venda e comprovantes de quitação',
      'Cadastro imobiliário (IPTU) e projeto/alvará, caso existam',
    ],
    whatsappTopic: 'regularização de imóvel',
  },
  {
    id: 'retificacao-desmembramento',
    numeral: 'III',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    title: 'Retificação de Área & Desmembramento',
    shortDescription:
      'Correção de metragens em matrícula, unificação, desmembramento e estruturação documental de terrenos.',
    modality: 'Extrajudicial & Técnico-Registral',
    overview:
      'Atuamos em parceria com engenheiros e topógrafos na instrução jurídica de procedimentos registrais complexos, corrigindo divergências de medidas, confrontações e viabilizando o fracionamento ou unificação segura de glebas e lotes.',
    situations: [
      'Divergência entre a área real do terreno e as medidas descritas na matrícula antiga.',
      'Desmembramento de lotes para venda individualizada, partilha familiar ou novos empreendimentos.',
      'Unificação (fusão) de matrículas contíguas para projetos arquitetônicos ou incorporação.',
      'Superação de notas devolutivas (exigências) emitidas pelo Oficial de Registro de Imóveis.',
    ],
    pathways: [
      'Retificação Administrativa de Área (art. 213 da Lei de Registros Públicos).',
      'Aprovação municipal de desmembramento/remembramento e registro das novas matrículas.',
    ],
    initialDocs: [
      'Matrícula do imóvel e levantamento planimétrico (se já realizado)',
      'Dados dos vizinhos confrontantes',
      'Certidão de zoneamento ou viabilidade municipal',
    ],
    whatsappTopic: 'retificação de área ou desmembramento de terreno',
  },
  {
    id: 'planejamento-patrimonial',
    numeral: 'IV',
    category: 'patrimonial',
    categoryLabel: 'Patrimonial & Tributário',
    title: 'Planejamento Patrimonial',
    shortDescription:
      'Proteção de bens familiares, estruturação de holdings e prevenção de riscos financeiros, societários e fiscais.',
    modality: 'Consultivo & Estruturante',
    overview:
      'Desenhamos arquiteturas jurídicas sob medida para famílias e proprietários de imóveis que desejam organizar a sucessão em vida, reduzir a carga tributária dentro da legalidade e evitar conflitos futuros entre herdeiros.',
    situations: [
      'Famílias com portfólio de imóveis buscando evitar a dilapidação patrimonial em inventários demorados.',
      'Estruturação de Holding Patrimonial Familiar com cláusulas de governança e usufruto.',
      'Doação em vida com reserva de usufruto, cláusulas de incomunicabilidade e impenhorabilidade.',
      'Organização de receitas de locação de imóveis próprios com eficiência tributária.',
    ],
    pathways: [
      'Estudo de viabilidade tributária e societária comparando cenários sucessórios.',
      'Constituição de Holding, acordos familiares, testamentos e escrituras de doação planejada.',
    ],
    initialDocs: [
      'Relação resumida dos imóveis e bens da família',
      'Estrutura familiar (regime de casamento e herdeiros)',
      'Declaração de IR (bens e direitos) para simulação fiscal',
    ],
    whatsappTopic: 'planejamento patrimonial e proteção de bens',
  },
  {
    id: 'tributos-imobiliarios',
    numeral: 'V',
    category: 'patrimonial',
    categoryLabel: 'Patrimonial & Tributário',
    title: 'Tributos Imobiliários (IPTU · ITBI · ITCMD)',
    shortDescription:
      'Análise, revisão de base de cálculo e defesa contra cobranças indevidas de impostos sobre imóveis e transmissões.',
    modality: 'Administrativo & Judicial',
    overview:
      'Avaliamos lançamentos fiscais e guias de recolhimento em operações imobiliárias e sucessórias, combatendo arbitragens abusivas do valor venal e recuperando valores recolhidos a maior nos últimos cinco anos.',
    situations: [
      'ITBI cobrado pela Prefeitura sobre valor arbitrado acima do valor real da transação (Tema 1113 STJ).',
      'Revisão de base de cálculo e busca de isenções legais no ITCMD em inventários e doações em SC.',
      'Impugnação de lançamentos indevidos de IPTU, majorações abruptas ou cobranças prescritas.',
      'Imunidade de ITBI na integralização de imóveis em capital social de empresas e holdings.',
    ],
    pathways: [
      'Requerimento administrativo, impugnação fiscal e pedido de restituição junto à Fazenda.',
      'Mandado de Segurança preventivo ou Ação de Repetição de Indébito Tributário.',
    ],
    initialDocs: [
      'Guia de ITBI, ITCMD ou carnê de IPTU questionado',
      'Contrato de compra e venda, escritura ou matrícula do imóvel',
      'Comprovantes de pagamento (em caso de pedido de restituição)',
    ],
    whatsappTopic: 'tributos imobiliários (IPTU, ITBI ou ITCMD)',
  },
  {
    id: 'inventario-partilha',
    numeral: 'VI',
    category: 'familia',
    categoryLabel: 'Sucessório & Família',
    title: 'Inventário & Partilha',
    shortDescription:
      'Processos ágeis de inventário em cartório (extrajudicial) e judicial, com foco em harmonia e economia fiscal.',
    modality: 'Extrajudicial (Cartório) & Judicial',
    overview:
      'Conduzimos inventários com sensibilidade humana e rigor técnico, priorizando sempre que possível a via extrajudicial em tabelionato — mais célere, reservada e econômica — inclusive regularizando imóveis pendentes do espólio no mesmo projeto.',
    situations: [
      'Abertura de inventário em cartório dentro do prazo legal para evitar multas de ITCMD.',
      'Inventário com imóveis sem escritura definitiva ou pendências fiscais/registrais.',
      'Sobrepartilha de bens descobertos posteriormente ou alvarás para venda de imóvel do espólio.',
      'Inventários judiciais complexos ou com divergência entre herdeiros.',
    ],
    pathways: [
      'Escritura Pública de Inventário e Partilha em Cartório de Notas (inclusive com menores/testamento mediante requisitos legais vigentes).',
      'Inventário Judicial ou Arrolamento Sumário quando necessário.',
    ],
    initialDocs: [
      'Certidão de óbito e documentos dos herdeiros',
      'Matrículas dos imóveis, documentos de veículos e extratos bancários',
      'Certidões negativas fiscais do falecido',
    ],
    whatsappTopic: 'inventário e partilha de bens',
  },
  {
    id: 'divorcio-familia',
    numeral: 'VII',
    category: 'familia',
    categoryLabel: 'Sucessório & Família',
    title: 'Divórcio & Direito de Família',
    shortDescription:
      'Resolução estratégica de divórcios consensuais e litigiosos, partilha patrimonial e acordos familiares.',
    modality: 'Extrajudicial & Judicial',
    overview:
      'Oferecemos condução discreta, técnica e equilibrada em dissoluções conjugais e questões familiares, com atenção especial à partilha correta de imóveis, empresas, financiamentos e à proteção dos filhos e da estabilidade financeira.',
    situations: [
      'Divórcio consensual em cartório com lavratura ágil e definição precisa da partilha de bens.',
      'Reconhecimento e dissolução de união estável, pactos antenupciais e contratos de convivência.',
      'Partilha de imóveis financiados, bens adquiridos antes do casamento ou quotas societárias.',
      'Guarda, convivência e pensão alimentícia estruturados com clareza e segurança.',
    ],
    pathways: [
      'Mediação e lavratura de Escritura Pública de Divórcio ou Dissolução em Cartório.',
      'Atuação judicial firme e reservada quando não há consenso entre as partes.',
    ],
    initialDocs: [
      'Certidão de casamento ou comprovante de união estável',
      'Relação dos bens adquiridos na constância da união',
      'Pacto antenupcial, se houver',
    ],
    whatsappTopic: 'divórcio ou direito de família',
  },
  {
    id: 'contratos',
    numeral: 'VIII',
    category: 'imobiliario',
    categoryLabel: 'Imobiliário & Registral',
    title: 'Análise & Elaboração de Contratos',
    shortDescription:
      'Confecção, revisão preventiva e due diligence em contratos de compra e venda, locação, permuta e acordos civis.',
    modality: 'Preventivo & Due Diligence',
    overview:
      'Antes de assinar um negócio imobiliário de alto valor no Litoral Catarinense, realizamos auditoria documental completa (due diligence) do imóvel e dos vendedores, redigindo cláusulas sob medida que blindam seu investimento.',
    situations: [
      'Compra de imóvel na planta, terreno em condomínio ou imóvel usado em Porto Belo e região.',
      'Auditoria de certidões dos vendedores para prevenir fraude à execução e riscos ocultos.',
      'Elaboração de contratos de permuta imobiliária, locação residencial/comercial e temporada.',
      'Distratos imobiliários, revisão de cláusulas abusivas e cobrança de atrasos em obras.',
    ],
    pathways: [
      'Due Diligence Imobiliária completa (análise de matrícula, ações judiciais, débitos fiscais e ônus).',
      'Redação ou revisão técnica de minutas contratuais com parecer conclusivo de riscos.',
    ],
    initialDocs: [
      'Minuta do contrato ou proposta recebida',
      'Matrícula atualizada do imóvel',
      'Dados completos (CPF/CNPJ) das partes envolvidas',
    ],
    whatsappTopic: 'análise ou elaboração de contrato imobiliário',
  },
];

export const methodSteps = [
  {
    number: '01',
    title: 'Análise da Documentação',
    description:
      'Você envia a matrícula, contrato ou relato inicial pelo WhatsApp ou em consulta reservada. Realizamos uma triagem técnica criteriosa para mapear a origem da posse, exigências cartorárias e riscos ocultos.',
    deliverable: 'Mapeamento claro das pendências',
  },
  {
    number: '02',
    title: 'Diagnóstico Estratégico',
    description:
      'Apresentamos o parecer com o caminho jurídico mais célere e econômico — priorizando a via extrajudicial em cartório sempre que cabível — acompanhado de cronograma realista e estimativa transparente de custos.',
    deliverable: 'Plano de ação e prazos honestos',
  },
  {
    number: '03',
    title: 'Execução & Conclusão',
    description:
      'Conduzimos cada requerimento junto a tabelionatos, registros de imóveis, prefeituras ou ao Judiciário com comunicação direta com a Dra. Juliani, até a entrega da escritura, matrícula regularizada ou sentença definitiva.',
    deliverable: 'Patrimônio seguro e documentado',
  },
];

export const legalArticles: LegalArticle[] = [
  {
    id: 'usucapiao-extrajudicial-sc',
    date: 'Novembro · 2026',
    category: 'Regularização Imobiliária',
    readTime: '4 min de leitura',
    author: 'Dra. Juliani Soares',
    title: 'Usucapião Extrajudicial em Santa Catarina: requisitos, ata notarial e prazos em cartório',
    excerpt:
      'Entenda como a via cartorária permite transformar a posse consolidada em escritura definitiva sem enfrentar a morosidade de uma ação judicial.',
    paragraphs: [
      {
        body: 'No Litoral Catarinense — especialmente em municípios de forte valorização imobiliária como Porto Belo, Itapema e Bombinhas — é muito comum encontrar imóveis adquiridos há décadas por contratos de gaveta, cessões de posse ou sucessões informais. Embora o possuidor pague IPTU e resida ou invista no local há anos, a ausência de matrícula em seu nome impede financiamentos bancários, desvaloriza o bem em até 35% e gera insegurança para a família.',
      },
      {
        heading: 'Quando é possível fazer diretamente em cartório?',
        body: 'A usucapião extrajudicial, prevista no art. 216-A da Lei de Registros Públicos e regulamentada pelo Provimento nº 149/2023 do CNJ, permite reconhecer a propriedade diretamente no Cartório de Registro de Imóveis, desde que haja posse mansa, pacífica e contínua pelo prazo exigido em lei (que varia de 5 a 15 anos conforme a modalidade) e ausência de litígio.',
      },
      {
        heading: 'Etapas essenciais: Ata Notarial e Planta Técnica',
        body: 'O procedimento exige assistência obrigatória de advogado e começa com a organização das provas de posse, levantamento topográfico (planta e memorial descritivo com ART/RRT) e lavratura da Ata Notarial em Tabelionato de Notas. Em seguida, o requerimento é protocolado no Registro de Imóveis competente para notificação de confrontantes e entes públicos, culminando na abertura ou registro da matrícula definitiva.',
      },
      {
        heading: 'Quanto tempo leva na prática?',
        body: 'Quando o dossiê documental é bem instruído desde o início — evitando notas devolutivas evitáveis —, o procedimento extrajudicial costuma tramitar entre 6 e 18 meses, uma fração do tempo de um processo judicial tradicional.',
      },
    ],
    keyTakeaway:
      'Uma triagem documental prévia evita custos desnecessários e indica se o seu caso comporta usucapião extrajudicial, adjudicação compulsória em cartório ou outra via mais rápida.',
  },
  {
    id: 'itbi-itcmd-planejamento-litoral',
    date: 'Outubro · 2026',
    category: 'Tributos & Patrimônio',
    readTime: '5 min de leitura',
    author: 'Dra. Juliani Soares',
    title: 'ITBI e ITCMD no Litoral Catarinense: como evitar cobranças indevidas e proteger seu patrimônio',
    excerpt:
      'Decisões vinculantes do STJ e estratégias lícitas de planejamento sucessório permitem corrigir bases de cálculo abusivas e reduzir o impacto fiscal.',
    paragraphs: [
      {
        body: 'Com a acelerada valorização imobiliária na Costa Esmeralda, proprietários, compradores e herdeiros frequentemente se deparam com guias de ITBI (na compra e venda) ou ITCMD (no inventário e na doação) calculadas sobre valores arbitrados muito acima da realidade negocial ou desconsiderando regras legais de cálculo.',
      },
      {
        heading: 'O entendimento do STJ sobre a base de cálculo do ITBI',
        body: 'No julgamento do Tema 1113, o Superior Tribunal de Justiça consolidou que a base de cálculo do ITBI é o valor efetivo da transação declarada pelo contribuinte — que goza de presunção de boa-fé —, não podendo o Município impor automaticamente um valor de referência unilateral sem prévio processo administrativo regular.',
      },
      {
        heading: 'Eficiência fiscal no Inventário e na Doação (ITCMD)',
        body: 'Em Santa Catarina, as alíquotas progressivas do ITCMD podem atingir percentuais relevantes sobre o patrimônio transmitido, além de multas severas quando o inventário não é aberto dentro do prazo legal. A análise antecipada do regime de bens, meação, avaliação patrimonial e instrumentos como doação com usufruto ou holding familiar permite organizar a sucessão com previsibilidade e economia real.',
      },
    ],
    keyTakeaway:
      'Mesmo quem já recolheu ITBI a maior nos últimos 5 anos pode avaliar juridicamente a possibilidade de restituição dos valores pagos indevidamente.',
  },
  {
    id: 'imovel-sem-escritura-porto-belo',
    date: 'Setembro · 2026',
    category: 'Direito Imobiliário',
    readTime: '4 min de leitura',
    author: 'Dra. Juliani Soares',
    title: 'Imóvel sem escritura ou com contrato de gaveta em Porto Belo: quais caminhos jurídicos existem?',
    excerpt:
      'Nem todo imóvel irregular precisa de usucapião. Conheça a diferença entre adjudicação compulsória, escritura pública, inventário e regularização registral.',
    paragraphs: [
      {
        body: 'É comum que proprietários acreditem que a usucapião é a única alternativa para regularizar um imóvel sem escritura. Na prática registral, escolher a via errada pode custar anos de espera e despesas evitáveis. Cada histórico documental aponta para um instrumento jurídico específico.',
      },
      {
        heading: 'Adjudicação Compulsória Extrajudicial',
        body: 'Quando o imóvel já possui matrícula individualizada e há contrato de promessa de compra e venda integralmente quitado, mas o vendedor desapareceu, faleceu ou se recusa a outorgar a escritura, a adjudicação compulsória em cartório costuma ser substancialmente mais célere que a usucapião.',
      },
      {
        heading: 'Regularização de obra, habite-se e retificação',
        body: 'Em outros casos, o proprietário já consta na matrícula do terreno, mas a casa ou edificação nunca foi averbada. Nessa hipótese, o foco é o alinhamento entre aprovação municipal, emissão de habite-se, regularização previdenciária da obra e averbação final no Registro de Imóveis.',
      },
    ],
    keyTakeaway:
      'Antes de contratar projetos ou recolher taxas, o diagnóstico jurídico da matrícula e da cadeia de contratos define o trajeto mais seguro e econômico.',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'marcelo',
    quote:
      'Resolveu a regularização do nosso terreno que estava parada há anos. Transparência total em cada etapa.',
    author: 'Marcelo A.',
    context: 'Regularização de Terreno · Porto Belo/SC',
  },
  {
    id: 'patricia',
    quote:
      'Inventário concluído em cartório muito mais rápido do que esperávamos, com economia real de impostos.',
    author: 'Patrícia L.',
    context: 'Inventário Extrajudicial & ITCMD',
  },
  {
    id: 'rodrigo',
    quote:
      'Atendimento humano e técnico. Explicou cada documento e cumpriu todos os prazos combinados.',
    author: 'Rodrigo M.',
    context: 'Assessoria Imobiliária & Patrimonial',
  },
];

export const faqItems: FaqItem[] = [
  {
    question: 'Quanto tempo demora uma Usucapião em Cartório?',
    answer:
      'A usucapião extrajudicial costuma levar de 6 a 18 meses, dependendo da documentação disponível, da elaboração de planta e ART/RRT, e da manifestação dos confrontantes e órgãos públicos. Realizamos uma triagem inicial para estimar o prazo real do seu caso.',
  },
  {
    question: 'Como regularizar um imóvel sem escritura em Porto Belo?',
    answer:
      'Analisamos a origem da posse, os contratos existentes e a matrícula atualizada no Cartório de Registro de Imóveis. A partir desse diagnóstico, indicamos o caminho mais seguro e célere: adjudicação compulsória extrajudicial, usucapião em cartório ou regularização junto à Prefeitura e ao registro imobiliário.',
  },
  {
    question: 'Como economizar legalmente no pagamento do ITCMD e do ITBI?',
    answer:
      'Com análise prévia e planejamento patrimonial é possível corrigir bases de cálculo arbitradas acima do valor real, aproveitar isenções e reduções previstas em lei e evitar multas por atraso. Também atuamos na restituição administrativa ou judicial de tributos pagos a maior.',
  },
  {
    question: 'É possível fazer o Inventário diretamente em Cartório?',
    answer:
      'Sim. Quando há consenso entre os herdeiros sobre a partilha, o inventário extrajudicial é concluído por escritura pública em Tabelionato de Notas, com prazo e custo significativamente menores do que o processo judicial tradicional.',
  },
  {
    question: 'Posso regularizar um imóvel comprado apenas com contrato de gaveta?',
    answer:
      'Na grande maioria dos casos, sim. A solução depende da cadeia de contratos, do tempo de posse e da situação da matrícula-mãe do terreno. Avaliamos os documentos para escolher entre escritura definitiva, adjudicação compulsória ou usucapião.',
  },
  {
    question: 'Moro fora de Porto Belo. O atendimento pode ser feito de forma online?',
    answer:
      'Sim. Atendemos presencialmente em nosso escritório no Centro de Porto Belo e também por videoconferência para proprietários e investidores de todo o Brasil ou do exterior que possuem imóveis em Santa Catarina, com envio digital de documentos e assinaturas eletrônicas cartorárias (e-Notariado).',
  },
];
