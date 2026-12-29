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
 * Dados profissionais e contatos reais do Higor Trigo.
 * Os textos de demandas (`focus`), hero, sobre, processo e FAQ foram redigidos
 * seguindo as normas de publicidade do CFP (sem promessas de resultado, sem
 * preços promocionais e sem depoimentos). Item "demandas" aguarda validação final
 * do profissional — basta editar `focus.areas` e `themes` abaixo.
 */
export const siteConfig = {
  isPreview: false,

  name: "Higor Trigo",
  monogram: "HT",
  role: "Psicólogo clínico",
  crp: "CRP 04/88432",
  therapyApproach: "Terapia Cognitivo-Comportamental (TCC)",
  approachLabel: "TCC · Prática Baseada em Evidências",

  whatsappNumber: "5533999196381",
  whatsappDisplay: "(33) 99919-6381",
  whatsappMessage:
    "Olá, Higor! Vim pelo site e gostaria de saber mais sobre o atendimento psicológico on-line e os horários disponíveis.",

  instagramHandle: "@higortrigo",
  instagramUrl: "https://www.instagram.com/higortrigo",
  email: "psi.higortrigo@gmail.com",

  attendanceMode: "Online",
  audience: "Adolescentes e adultos",

  // Topo: foto de formatura. Sobre: selfie com o cachorro.
  heroImage: "/images/higor-topo.jpg",
  portraitImage: "/images/higor-retrato.jpg",

  hero: {
    titleBefore: "Um espaço para",
    titleEmphasis: "compreender",
    titleAfter: "o que você sente.",
    description:
      "Psicoterapia on-line para adolescentes e adultos, fundamentada na Terapia Cognitivo-Comportamental (TCC) e na Prática Baseada em Evidências, com escuta atenta e respeito à sua história.",
    primaryCta: "Agendar primeira conversa",
    secondaryCta: "Conhecer o trabalho",
  },

  themes: [
    "Ansiedade e preocupações",
    "Adolescência e autoconhecimento",
    "Relacionamentos e vínculos",
    "Autoestima e autocrítica",
    "Transições de vida",
    "Estudos e trabalho",
    "Terapia Cognitivo-Comportamental",
    "Prática Baseada em Evidências",
  ],

  about: {
    eyebrow: "Sobre o profissional",
    title: "Escuta qualificada, técnica e respeito ao seu tempo.",
    paragraphs: [
      "Sou Higor Trigo, psicólogo clínico (CRP 04/88432), formado em Psicologia pela UNEC, com formação em Prática Baseada em Evidências (PBE) pelo NEPSI MG. Atendo adolescentes e adultos em psicoterapia on-line, por meio da Terapia Cognitivo-Comportamental (TCC).",
      "Na TCC, investigamos juntos a relação entre pensamentos, emoções e comportamentos para compreender o que está acontecendo e construir novas formas de lidar com os desafios. A Prática Baseada em Evidências orienta esse cuidado a partir de pesquisas científicas, da experiência clínica e dos valores e preferências de cada pessoa.",
      "Cada processo tem seu próprio ritmo. Por isso, os objetivos da terapia são definidos em comum acordo, com transparência, sigilo profissional e respeito à sua história — sem fórmulas prontas nem promessas de resultado.",
    ],
    signatureNote: "TCC · Prática Baseada em Evidências",
    panel: {
      label: "Formação & credenciais",
      title: "Ciência para orientar o cuidado, escuta para compreender a pessoa.",
      items: [
        { label: "Graduação", value: "Psicologia — UNEC" },
        {
          label: "Formação complementar",
          value: "Prática Baseada em Evidências (PBE) — NEPSI MG",
        },
        {
          label: "Abordagem clínica",
          value: "Terapia Cognitivo-Comportamental (TCC)",
        },
        { label: "Registro profissional", value: "CRP 04/88432" },
      ],
      footnote:
        "Prática clínica pautada pelo Código de Ética Profissional do Psicólogo.",
    },
  },

  focus: {
    eyebrow: "Principais demandas",
    title: "Questões que podem encontrar espaço na psicoterapia.",
    description:
      "Em diferentes fases da vida, certas questões pedem um olhar mais atento e um espaço protegido para serem compreendidas.",
    areas: [
      {
        number: "01",
        title: "Ansiedade e preocupações",
        description:
          "Para compreender pensamentos acelerados, tensão, insegurança e a sensação de estar sempre em alerta diante do presente e do futuro.",
      },
      {
        number: "02",
        title: "Humor e autocrítica",
        description:
          "Um espaço para olhar para momentos de desânimo, tristeza recorrente, perda de motivação e uma relação excessivamente dura consigo mesmo.",
      },
      {
        number: "03",
        title: "Vínculos e relações",
        description:
          "Para refletir sobre relações familiares, amizades e afetos, limites pessoais, comunicação e formas de se posicionar diante do outro.",
      },
      {
        number: "04",
        title: "Adolescência e identidade",
        description:
          "Acolhimento para questões próprias dessa fase, como autoconhecimento, pertencimento, expectativas, conflitos e construção de identidade.",
      },
      {
        number: "05",
        title: "Estudos, trabalho e pressão",
        description:
          "Para examinar a relação com o desempenho, a cobrança por resultados, a organização da rotina, o cansaço e a necessidade de descanso.",
      },
      {
        number: "06",
        title: "Transições de vida",
        description:
          "Escolhas, finais de ciclo, mudanças de cidade ou de fase que pedem clareza para decidir e suporte para atravessar mudanças.",
      },
    ] satisfies FocusArea[],
    footerNote:
      "As demandas acima são exemplos de temas que podem ser trabalhados em psicoterapia, e não substituem avaliação individual. Cada processo é singular e não envolve promessa de resultado.",
  },

  approach: {
    eyebrow: "Como funciona",
    title: "Um processo construído em conjunto, com clareza em cada etapa.",
    description:
      "Da primeira mensagem ao acompanhamento contínuo, você sabe o que esperar e pode esclarecer suas dúvidas antes de começar.",
    steps: [
      {
        number: "01",
        title: "Primeiro contato",
        tag: "WhatsApp",
        description:
          "Você envia uma mensagem pelo WhatsApp para consultar valores, horários disponíveis e esclarecer dúvidas sobre o atendimento on-line.",
      },
      {
        number: "02",
        title: "Sessão inicial",
        tag: "Escuta e apresentação",
        description:
          "Um encontro on-line para você contar o que motivou a busca por terapia, apresentar sua história e conhecer a forma de trabalho do psicólogo.",
      },
      {
        number: "03",
        title: "Objetivos terapêuticos",
        tag: "Direcionamento conjunto",
        description:
          "Com base na escuta e em recursos da TCC, definimos em conjunto os focos do trabalho terapêutico, de maneira transparente e realista.",
      },
      {
        number: "04",
        title: "Processo terapêutico",
        tag: "Continuidade e revisão",
        description:
          "As sessões seguem com a frequência combinada e confidencialidade, com espaço para revisar o percurso e os objetivos sempre que necessário.",
      },
    ] satisfies ProcessStep[],
    modalities: [
      {
        type: "online" as const,
        tag: "On-line · Todo o Brasil",
        title: "Atendimento on-line",
        description:
          "Sessões por videochamada para adolescentes e adultos de qualquer cidade ou estado, mantendo hora marcada, duração combinada e sigilo profissional.",
        details: [
          "Sem deslocamento e com mais flexibilidade de rotina",
          "Basta um local privado, silencioso e internet estável",
          "Modalidade regulamentada pelo Conselho Federal de Psicologia",
        ],
      },
      {
        type: "sessions" as const,
        tag: "Estrutura do acompanhamento",
        title: "Como são as sessões",
        description:
          "Encontros individuais com estrutura clara, combinando escuta, reflexão e recursos práticos da Terapia Cognitivo-Comportamental.",
        details: [
          "Frequência e duração combinadas no início do processo",
          "Planos e objetivos construídos em conjunto",
          "Sigilo garantido pelo Código de Ética Profissional",
        ],
      },
    ],
  },

  faq: {
    eyebrow: "Perguntas frequentes",
    title: "Antes de começar, tire suas dúvidas.",
    description:
      "Informações claras ajudam você (ou sua família) a decidir com tranquilidade sobre o início da psicoterapia.",
    items: [
      {
        question: "Como funciona a Terapia Cognitivo-Comportamental (TCC)?",
        answer:
          "A TCC é uma abordagem fundamentada em evidências científicas que trabalha a relação entre pensamentos, emoções e comportamentos. As sessões costumam ser colaborativas e estruturadas: você e o psicólogo definem temas e objetivos juntos, compreendem padrões que geram sofrimento e experimentam novas formas de resposta no dia a dia.",
      },
      {
        question: "Como funciona a terapia para adolescentes?",
        answer:
          "No atendimento de adolescentes, o contato inicial costuma envolver também os responsáveis para alinhar informações práticas e o contexto da busca. A partir das sessões, o adolescente conta com seu próprio espaço de fala e sigilo, observadas as exceções previstas no Código de Ética Profissional do Psicólogo, como situações de risco à integridade física ou à vida.",
      },
      {
        question: "O atendimento é somente on-line?",
        answer:
          "Sim, o atendimento é exclusivamente on-line, por videochamada, para adolescentes e adultos de qualquer lugar do Brasil, conforme as normas do Conselho Federal de Psicologia. Para uma boa experiência, recomenda-se estar em um ambiente privado, sem interrupções, com conexão estável de internet.",
      },
      {
        question: "O que é Prática Baseada em Evidências (PBE)?",
        answer:
          "A Prática Baseada em Evidências integra três dimensões no cuidado: a melhor evidência disponível na literatura científica, a experiência clínica do psicólogo e as características, valores e preferências da pessoa atendida. Na prática, significa escolher caminhos terapêuticos com fundamento científico sem perder a singularidade de quem está em terapia.",
      },
      {
        question: "O que eu disser nas sessões fica em sigilo?",
        answer:
          "Sim. O sigilo profissional é um dever ético do psicólogo, previsto no Código de Ética Profissional do Psicólogo, observadas apenas as exceções expressamente previstas na legislação e em normas profissionais, como situações de risco à vida.",
      },
      {
        question: "Como funcionam frequência, duração, valores e horários?",
        answer:
          "Em geral, a psicoterapia acontece em encontros semanais. Frequência, duração, valores, forma de pagamento e horários disponíveis são informados de forma transparente pelo WhatsApp antes de qualquer confirmação de agendamento.",
      },
    ] satisfies FaqItem[],
  },

  cta: {
    eyebrow: "Vamos conversar?",
    titleBefore: "Você não precisa ter todas as respostas",
    titleEmphasis: "antes",
    titleAfter: "de começar.",
    description:
      "Entre em contato pelo WhatsApp para saber mais sobre a psicoterapia on-line para adolescentes e adultos, consultar valores e verificar os horários disponíveis.",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const phone = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessage);
  return `https://wa.me/${phone}?text=${text}`;
}
