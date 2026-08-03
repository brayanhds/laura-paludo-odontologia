/**
 * Conteúdo da página /servicos.
 *
 * Cada bloco tem uma foto e um grupo de abas. Trocar de aba troca o texto,
 * não a foto — mesmo padrão da referência.
 *
 * As fotos ainda não existem: `src: null` renderiza o espaço reservado com a
 * `nota` dentro. Para publicar uma foto, colocar o arquivo em
 * `public/imagens/servicos/` e trocar o `src` — o resto do layout não muda.
 */

export type Aba = {
  rotulo: string;
  paragrafos: string[];
};

export type BlocoServico = {
  id: string;
  imagem: {
    src: string | null;
    alt: string;
    /** Some quando a foto entra. Descreve o que fotografar. */
    nota: string;
    objectPosition?: string;
  };
  abas: Aba[];
};

export const cabecalho = {
  titulo: "Nossos serviços",
  texto:
    "Nos comprometemos a proporcionar a você uma experiência odontológica excepcional a cada visita ao nosso consultório. Utilizamos sempre instrumentos e equipamentos de última geração.",
};

export const blocos: BlocoServico[] = [
  {
    id: "sono",
    imagem: {
      src: null,
      alt: "",
      nota: "Foto do aparelho de avanço mandibular ou de um atendimento de DTM",
    },
    abas: [
      {
        rotulo: "Ronco e apneia do sono",
        paragrafos: [
          "Roncar nem sempre é só incômodo para quem dorme ao lado. Em parte dos casos existe apneia do sono junto — pausas na respiração durante a noite que fragmentam o sono sem que você perceba.",
          "Um dos caminhos de tratamento é o aparelho de avanço mandibular, também chamado de placa de ronco. É um dispositivo usado para dormir, que mantém a mandíbula levemente à frente e ajuda a manter a passagem de ar aberta.",
          "A indicação depende de avaliação. Nossa equipe examina o seu caso antes de definir qualquer conduta.",
        ],
      },
      {
        rotulo: "DTM, dor orofacial e bruxismo",
        paragrafos: [
          "DTM quer dizer disfunção temporomandibular: um problema na articulação que liga a mandíbula ao crânio, aquela que você sente mexer na frente da orelha ao abrir a boca.",
          "Ela costuma aparecer como dor ao mastigar, estalo ao abrir a boca, dor de cabeça ao acordar ou travamento da mandíbula. O bruxismo — apertar ou ranger os dentes, quase sempre dormindo — anda junto com frequência.",
          "O tratamento começa pelo diagnóstico do que está gerando a sobrecarga, e não apenas pelo alívio da dor.",
        ],
      },
    ],
  },
  {
    id: "criancas",
    imagem: {
      src: null,
      alt: "",
      nota: "Foto da sala de odontopediatria ou de um atendimento infantil",
    },
    abas: [
      {
        rotulo: "Odontopediatria",
        paragrafos: [
          "A sala infantil foi pensada para a criança reconhecer o lugar como dela. Quando o tratamento envolve aparelho, ela escolhe o tema.",
          "O atendimento respeita o tempo de cada criança. A primeira consulta serve tanto para examinar quanto para a criança se familiarizar com o consultório, sem pressa.",
        ],
      },
      {
        rotulo: "Crianças com TEA e outras atipias",
        paragrafos: [
          "Nossa equipe atende crianças com transtorno do espectro autista e outras atipias em salas preparadas para isso: luz suave, tons neutros e menos estímulo visual.",
          "O ritmo é o da criança. Quantas visitas forem necessárias para ela se sentir segura antes de qualquer procedimento.",
        ],
      },
      {
        rotulo: "Ortodontia preventiva e interceptativa",
        paragrafos: [
          "Ortodontia interceptativa é o tratamento feito enquanto os ossos da face ainda estão crescendo. A ideia é orientar esse crescimento em vez de corrigir depois que ele terminou.",
          "Por isso a idade da avaliação importa. Uma consulta cedo permite acompanhar e agir na hora certa — que nem sempre é a hora de colocar aparelho.",
        ],
      },
    ],
  },
  {
    id: "sedacao",
    imagem: {
      src: null,
      alt: "",
      nota: "Foto do equipamento de óxido nitroso ou da sala de sedação",
    },
    abas: [
      {
        rotulo: "Sedação consciente",
        paragrafos: [
          "Chamamos de sedação consciente o uso do óxido nitroso, um gás inalado por uma máscara nasal durante o procedimento. Você continua acordado e conversando, apenas mais relaxado.",
          "O efeito passa poucos minutos depois que a máscara sai. Nossa equipe conta com profissionais habilitados para essa modalidade.",
        ],
      },
      {
        rotulo: "Sedação medicamentosa",
        paragrafos: [
          "Feita com medicação tomada antes da consulta, conforme prescrição e avaliação prévia.",
          "É uma alternativa para quem sente muita ansiedade só de pensar em sentar na cadeira, e viabiliza tratamentos que ficariam adiados por medo.",
        ],
      },
      {
        rotulo: "Sedação intravenosa",
        paragrafos: [
          "Indicada para procedimentos mais longos ou para pacientes com odontofobia acentuada. É aplicada na veia e acompanhada durante todo o atendimento.",
          "As três modalidades são realizadas no próprio consultório, o que evita deslocamento para outro local.",
        ],
      },
    ],
  },
  {
    id: "ortodontia",
    imagem: {
      src: null,
      alt: "",
      nota: "Foto de alinhadores, aparelho ou documentação ortodôntica",
    },
    abas: [
      {
        rotulo: "Invisalign e alinhadores",
        paragrafos: [
          "Alinhadores são placas transparentes e removíveis, trocadas conforme os dentes se movem. Você tira para comer e para escovar.",
          "Nem todo caso é resolvido por alinhador. A avaliação define se ele atende ou se o aparelho fixo é o caminho mais adequado.",
        ],
      },
      {
        rotulo: "Ortodontia",
        paragrafos: [
          "Três ortodontistas fazem parte da nossa equipe, o que permite acompanhar casos de criança, adolescente e adulto.",
          "O planejamento parte da documentação completa: fotos, modelos e radiografias. Só depois disso definimos o aparelho e o tempo estimado.",
        ],
      },
      {
        rotulo: "Ortopedia funcional",
        paragrafos: [
          "A ortopedia funcional dos maxilares trabalha o crescimento e a posição dos ossos da face, não só a posição dos dentes.",
          "É mais comum na infância e adolescência, quando o osso ainda responde bem a esse estímulo.",
        ],
      },
    ],
  },
  {
    id: "estetica",
    imagem: {
      src: null,
      alt: "",
      nota: "Foto de close de sorriso ou de prova de lentes / escala de cor",
    },
    abas: [
      {
        rotulo: "Estética do sorriso",
        paragrafos: [
          "Lentes de contato dentais e laminados cerâmicos são lâminas finas coladas na frente do dente para corrigir forma, cor ou pequenos desalinhamentos.",
          "O planejamento é individual e começa por entender o que te incomoda. O objetivo é um resultado que combine com o seu rosto, não um padrão pronto.",
        ],
      },
      {
        rotulo: "Clareamento dental",
        paragrafos: [
          "Pode ser feito no consultório, em casa com moldeira, ou combinando os dois. A escolha depende da sua rotina e da sensibilidade dos seus dentes.",
          "Antes de clarear, avaliamos a saúde dos dentes e da gengiva. Manchas nem sempre são só de cor.",
        ],
      },
      {
        rotulo: "Dentística",
        paragrafos: [
          "Dentística é a área que restaura o dente: restaurações, reconstruções e ajustes de forma e cor.",
          "É o que resolve o dente lascado, a restauração antiga que escureceu e o pequeno defeito que aparece na foto.",
        ],
      },
      {
        // Pendente: a lista de procedimentos ainda não veio da clínica. Até
        // chegar, o texto fala da abordagem e não nomeia procedimento — só o
        // botox está registrado em _memoria/empresa.md, e um só não é lista.
        rotulo: "Harmonização facial",
        paragrafos: [
          "Harmonização facial é o conjunto de procedimentos que cuidam do equilíbrio entre o sorriso e o rosto: proporção, contorno e expressão.",
          "Quem conduz é a Dra. Laura, dentro do mesmo planejamento do seu tratamento odontológico. O que faz sentido para você sai da avaliação individual, e não de um pacote pronto.",
        ],
      },
    ],
  },
  {
    id: "reabilitacao",
    imagem: {
      src: null,
      alt: "",
      nota: "Foto de planejamento de implante, radiografia ou prótese",
    },
    abas: [
      {
        rotulo: "Implantes",
        paragrafos: [
          "O implante é um pino de titânio colocado no osso, que passa a fazer o papel da raiz do dente perdido. Sobre ele vai a coroa.",
          "Em parte dos casos é possível sair da cirurgia já com um dente provisório fixo, o que depende das condições do seu osso.",
        ],
      },
      {
        rotulo: "Enxerto ósseo",
        paragrafos: [
          "Quando o dente é perdido, o osso ao redor tende a diminuir com o tempo. Se sobrar pouco osso, o enxerto recupera esse volume antes do implante.",
          "O levantamento de seio maxilar é um procedimento parecido, feito na região dos dentes de trás de cima.",
        ],
      },
      {
        rotulo: "Prótese",
        paragrafos: [
          "Prótese fixa devolve a forma e a função de dentes muito destruídos ou ausentes.",
          "A Dra. Laura Paludo é especialista em prótese e em endodontia, o que permite planejar juntas a recuperação da raiz e a reconstrução do dente.",
        ],
      },
    ],
  },
  {
    id: "cirurgia",
    imagem: {
      src: null,
      alt: "",
      nota: "Foto do centro cirúrgico, do microscópio ou do laser",
    },
    abas: [
      {
        rotulo: "Endodontia",
        paragrafos: [
          "Endodontia é o tratamento de canal: a remoção do tecido inflamado de dentro da raiz do dente, seguida do preenchimento desse espaço.",
          "É o que permite manter um dente que, sem o tratamento, precisaria ser extraído.",
        ],
      },
      {
        rotulo: "Cirurgia e siso",
        paragrafos: [
          "A extração de siso é a cirurgia mais comum aqui. Nem todo siso precisa sair — a indicação vem da radiografia e da avaliação.",
          "Quando o procedimento gera ansiedade, ele pode ser feito com uma das três modalidades de sedação.",
        ],
      },
      {
        rotulo: "Laserterapia",
        paragrafos: [
          "O laser é usado como apoio na cicatrização e no controle do desconforto após alguns procedimentos.",
          "Entra como complemento do tratamento, sempre indicado caso a caso.",
        ],
      },
    ],
  },
];

export const rodape = {
  titulo: "Não sabe por onde começar?",
  texto:
    "Cada caso começa por uma avaliação individualizada. Conte para a nossa equipe o que está te incomodando e a gente indica o caminho.",
  cta: { label: "Falar com a nossa equipe", href: "https://wa.me/5554997063411" },
};

export const metadados = {
  title: "Serviços — Laura Paludo Odontologia",
  description:
    "Tratamentos realizados na clínica: ronco e apneia, DTM, odontopediatria, sedação, ortodontia, estética do sorriso, implantes, endodontia e cirurgia.",
};
