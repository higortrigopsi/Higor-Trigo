export interface FocusArea {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  tag: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * ARQUIVO CENTRAL DE CONTEÚDO
 * --------------------------------------------------------------------------
 * Ao receber os dados reais do psicólogo, edite principalmente os campos
 * abaixo e mude `isPreview` para `false` para remover o aviso de demonstração
 * e liberar SEO/indexação.
 */
export const siteConfig = {
  isPreview: true,
  showPhotoPlaceholder: true,

  name: "Higor Trigo",
  monogram: "HT",
  role: "Psicólogo clínico",
  crp: "CRP 00/00000",
  therapyApproach: "Psicologia clínica",
  approachLabel: "Psicoterapia individual",

  // Número com código do país + DDD + número (somente números no link).
  whatsappNumber: "5511999999999",
  whatsappDisplay: "(11) 99999-9999",
  whatsappMessage:
    "Olá! Vim pelo site e gostaria de saber mais sobre o atendimento psicológico e os horários disponíveis.",

  instagramHandle: "@seuinstagram",
  instagramUrl: "https://www.instagram.com/",
  email: "contato@seudominio.com.br",

  city: "Sua cidade",
  locationLabel: "Sua cidade · UF",
  address: "Endereço do consultório a confirmar",
  attendanceMode: "Online e presencial",
  audience: "Adultos",

  // Quando houver foto real, salve em /public/images/retrato.jpg e informe:
  // portraitImage: "/images/retrato.jpg"
  portraitImage: null as string | null,
  environmentImage: "/images/ambiente.jpg",

  hero: {
    titleBefore: "Um espaço para",
    titleEmphasis: "se ouvir",
    titleAfter: "com calma, presença e profundidade.",
    description:
      "Psicoterapia individual pautada pela escuta cuidadosa, pelo rigor ético e pelo respeito à sua história — para compreender o que você vive no seu próprio tempo.",
    primaryCta: "Agendar primeira conversa",
    secondaryCta: "Conhecer o trabalho",
    imageCaption: "Ambiente acolhedor · imagem ilustrativa",
  },

  themes: [
    "Ansiedade e sobrecarga",
    "Autoconhecimento",
    "Relacionamentos",
    "Transições de vida",
    "Luto e perdas",
    "Vida profissional",
  ],

  about: {
    eyebrow: "Sobre o profissional",
    title: "Um olhar técnico que respeita a sua história — e o seu tempo.",
    paragraphs: [
      "Sou Higor Trigo, psicólogo clínico. Meu trabalho é oferecer um espaço de escuta atenta e confidencial, em que você possa falar com liberdade sobre aquilo que sente, mesmo quando ainda não encontra palavras exatas.",
      "Acredito em uma psicoterapia que une conhecimento técnico, presença e sensibilidade. Cada processo tem seu próprio ritmo: mais do que fórmulas prontas, buscamos compreender seus significados, seus contextos e as possibilidades que fazem sentido para você.",
    ],
    signatureNote: "Escuta qualificada · sigilo · ética profissional",
  },

  focus: {
    eyebrow: "Principais demandas",
    title: "Quando a vida pede mais espaço para ser compreendida.",
    description:
      "Diferentes momentos trazem diferentes perguntas. A psicoterapia pode ser um lugar para investigá-las com calma, sem pressa de ter todas as respostas.",
    areas: [
      {
        number: "01",
        title: "Ansiedade e sobrecarga",
        description:
          "Para compreender preocupações constantes, pensamentos acelerados, tensão e o peso de uma rotina que exige demais.",
      },
      {
        number: "02",
        title: "Relacionamentos e vínculos",
        description:
          "Para refletir sobre afetos, limites, padrões de relação e a maneira como você se posiciona diante do outro.",
      },
      {
        number: "03",
        title: "Transições de vida",
        description:
          "Mudanças de carreira, mudanças de cidade, novos papéis ou fases que pedem um reencontro com aquilo que importa.",
      },
      {
        number: "04",
        title: "Autoestima e autopercepção",
        description:
          "Para olhar com mais honestidade e gentileza para si mesmo, reconhecendo críticas internas e modos de se cobrar.",
      },
      {
        number: "05",
        title: "Luto e perdas",
        description:
          "Um espaço de acolhimento para elaborar ausências, despedidas e outras formas de perda, respeitando seu tempo.",
      },
      {
        number: "06",
        title: "Burnout e trabalho",
        description:
          "Para examinar exaustão, pressão por desempenho e relação com o trabalho sem reduzir sua vida a uma produtividade.",
      },
    ] satisfies FocusArea[],
    footerNote:
      "Cada processo é singular. A psicoterapia não oferece fórmulas universais nem promessas de resultado — oferece um percurso de cuidado e compreensão.",
  },

  approach: {
    eyebrow: "Como funciona",
    title: "A terapia é um processo construído a dois.",
    description:
      "Do primeiro contato ao acompanhamento contínuo, clareza sobre cada etapa ajuda a construir confiança e segurança.",
    steps: [
      {
        number: "01",
        title: "Primeiro contato",
        tag: "Informações iniciais",
        description:
          "Você entra em contato pelo WhatsApp, esclarece suas dúvidas sobre o atendimento e consulta os horários disponíveis.",
      },
      {
        number: "02",
        title: "Sessão inicial",
        tag: "Escuta e apresentação",
        description:
          "Um encontro para você apresentar o que está vivendo, conhecer a forma de trabalho do psicólogo e fazer perguntas.",
      },
      {
        number: "03",
        title: "Direcionamento conjunto",
        tag: "Plano terapêutico",
        description:
          "Objetivos e caminhos são conversados com transparência, considerando sua história, suas necessidades e seu momento.",
      },
      {
        number: "04",
        title: "Processo terapêutico",
        tag: "Continuidade e revisão",
        description:
          "As sessões seguem com regularidade e confidencialidade, com espaço para revisar o percurso sempre que necessário.",
      },
    ] satisfies ProcessStep[],
    modalities: [
      {
        type: "online" as const,
        title: "Atendimento online",
        description:
          "Sessões por videochamada, mantendo hora marcada, duração combinada e sigilo profissional.",
        details: [
          "De onde você estiver, com local privado",
          "Rotina mais flexível e sem deslocamento",
          "Para pessoas em diferentes cidades",
        ],
      },
      {
        type: "presencial" as const,
        title: "Atendimento presencial",
        description:
          "Um ambiente reservado e tranquilo para a sessão. Local, horários e orientações de chegada são informados no contato inicial.",
        details: [
          "Endereço e acesso informados previamente",
          "Consultório com privacidade e conforto",
          "Horários combinados previamente",
        ],
      },
    ],
  },

  faq: {
    eyebrow: "Perguntas frequentes",
    title: "Antes de começar, tire suas dúvidas.",
    description:
      "Reunimos respostas para as perguntas mais comuns de quem está pensando em iniciar psicoterapia.",
    items: [
      {
        question: "Como funciona a primeira sessão?",
        answer:
          "É um momento inicial de escuta e conhecimento mútuo. Você pode contar o que motivou a busca por terapia, trazer suas dúvidas e compreender como o psicólogo trabalha. Não é preciso preparar um relato ou chegar com tudo organizado.",
      },
      {
        question: "Com que frequência e duração são as sessões?",
        answer:
          "Em geral, a psicoterapia individual acontece em encontros semanais, com duração média de 50 minutos. A frequência e a organização dos horários são combinadas no início do acompanhamento.",
      },
      {
        question: "O que eu disser nas sessões fica em sigilo?",
        answer:
          "Sim. O sigilo profissional é um dever ético do psicólogo, previsto no Código de Ética Profissional do Psicólogo, observadas apenas as exceções expressamente previstas na legislação e em norma.",
      },
      {
        question: "O atendimento online funciona bem?",
        answer:
          "As sessões online mantêm a mesma estrutura de hora marcada, duração combinada e sigilo profissional. Para que o encontro seja tranquilo, recomenda-se um ambiente privado e uma conexão estável com a internet.",
      },
      {
        question: "Como saber se o processo terapêutico faz sentido para mim?",
        answer:
          "O contato inicial e a sessão de abertura são justamente momentos para conhecer a proposta, perguntar o que precisar e perceber como você se sente nessa relação. A construção de confiança faz parte do processo.",
      },
      {
        question: "Como consulto valores e horários disponíveis?",
        answer:
          "Valores, formas de pagamento e agenda são informados diretamente pelo WhatsApp no contato inicial, com transparência antes de qualquer confirmação de agendamento.",
      },
    ] satisfies FaqItem[],
  },

  cta: {
    eyebrow: "Vamos conversar?",
    titleBefore: "Você não precisa organizar tudo",
    titleEmphasis: "sozinho",
    titleAfter: "antes de começar.",
    description:
      "O primeiro passo pode ser apenas uma conversa para entender suas necessidades e esclarecer suas dúvidas.",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const phone = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessage);
  return `https://wa.me/${phone}?text=${text}`;
}
