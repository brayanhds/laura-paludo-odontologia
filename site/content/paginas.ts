/**
 * Conteúdo das páginas /equipe e /consultorio.
 * A /servicos tem arquivo próprio; a /contato reaproveita `clinica` de site.ts.
 */

export const equipe = {
  cabecalho: {
    titulo: "Nossa equipe",
    texto:
      "Um especialista dedicado para cada área. Assim o seu tratamento acontece todo aqui, com a nossa equipe olhando para o mesmo planejamento.",
  },

  blocos: [
    {
      titulo: "Dra. Laura Paludo",
      paragrafos: [
        "Cirurgiã-dentista, especialista em Endodontia e Prótese, é quem responde tecnicamente pela clínica.",
        "A combinação das duas especialidades permite planejar junto o que costuma ser tratado em separado: a recuperação da raiz do dente e a reconstrução da parte visível.",
        "A clínica fica em Carlos Barbosa e atende também a Serra Gaúcha.",
      ],
      cta: { label: "Agende sua avaliação", href: "https://wa.me/5554997063411" },
      imagem: {
        src: "/imagens/laura-paludo-hero.jpg",
        alt: "Dra. Laura Paludo em pé no consultório, de jaleco branco",
        // Foto vertical num quadro 4:3: 40% da altura fica de fora. Em `top`
        // sobrava teto demais; 16% sobe o enquadramento sem encostar na cabeça.
        objectPosition: "center 16%",
      },
    },
  ],

  lista: {
    titulo: "Quem atende você",
    /**
     * Fonte: _memoria/empresa.md. Não inventar nomes nem funções.
     *
     * `foto: null` renderiza o espaço reservado com as iniciais. Para publicar
     * um retrato, salvar em `public/imagens/equipe/` e trocar o null pelo
     * caminho — nada mais precisa mudar.
     */
    pessoas: [
      { nome: "Dra. Laura Paludo", funcao: "Endodontia e prótese · responsável técnica", foto: null },
      { nome: "Igor Lock Petroli", funcao: "Implantes", foto: null },
      { nome: "Verônica Notari", funcao: "Ortodontia", foto: null },
      { nome: "Douglas Ferla", funcao: "Ortodontia", foto: null },
      { nome: "Geórgia Cancian", funcao: "Ortodontia", foto: null },
      { nome: "Talita Postinguer", funcao: "Odontopediatria", foto: null },
      {
        nome: "Paola Zanella",
        funcao: "Odontopediatria · habilitada em óxido nitroso, ortodontia interceptativa e laserterapia",
        foto: null,
      },
      { nome: "Eduarda Bianchini", funcao: "Dentística e estética", foto: null },
      { nome: "Angélica Pires Anselimini", funcao: "Coordenação", foto: null },
      { nome: "Evanes Girotto", funcao: "Auxiliar em saúde bucal", foto: null },
      { nome: "Rosiane Kroth", funcao: "Secretaria", foto: null },
    ] as { nome: string; funcao: string; foto: string | null }[],
  },

  metadados: {
    title: "Nossa equipe — Laura Paludo Odontologia",
    description:
      "Conheça a Dra. Laura Paludo e a equipe da clínica: especialista dedicado por área, em Carlos Barbosa/RS.",
  },
};

export const consultorio = {
  cabecalho: {
    titulo: "Nosso consultório",
    texto:
      "O espaço foi pensado sala por sala, para que cada etapa do tratamento aconteça em um ambiente confortável. Veja como é por dentro antes da sua primeira visita.",
  },

  // Fotos reais da clínica. Todas quadradas ou próximas disso.
  fotos: [
    {
      src: "/imagens/espaco/espaco-00.jpg",
      alt: "Recepção com parede 3D branca, letreiro dourado Laura Paludo e poltronas verdes",
    },
    {
      src: "/imagens/espaco/espaco-01.jpg",
      alt: "Bancada de atendimento da recepção",
    },
    {
      src: "/imagens/espaco/espaco-04.jpg",
      alt: "Sala de planejamento com mesa de mármore, painel ripado de madeira e televisão",
    },
    {
      src: "/imagens/espaco/espaco-03.jpg",
      alt: "Consultório com bancada de mármore e espelho oval dourado",
    },
    {
      src: "/imagens/espaco/espaco-05.jpg",
      alt: "Consultório com armário cinza, espelho oval e prateleiras douradas",
    },
    {
      src: "/imagens/espaco/espaco-06.jpg",
      alt: "Consultório com cadeira odontológica ao lado de janela ampla",
    },
    {
      src: "/imagens/espaco/espaco-02.jpg",
      alt: "Sala de odontopediatria com parede lilás, urso ilustrado e cadeira temática",
    },
    {
      src: "/imagens/kids/criancas-02.jpg",
      alt: "Cadeira odontológica infantil com bichos de pelúcia e escova de dentes",
    },
  ],

  rodape: {
    titulo: "Venha conhecer pessoalmente",
    texto:
      "Estamos no centro de Carlos Barbosa, no mesmo prédio do Sicredi. Marque um horário e conheça o espaço.",
    cta: { label: "Falar com a nossa equipe", href: "https://wa.me/5554997063411" },
  },

  metadados: {
    title: "Nosso consultório — Laura Paludo Odontologia",
    description:
      "Conheça o espaço da clínica em Carlos Barbosa/RS: recepção, salas de atendimento e sala infantil.",
  },
};

export const paginaContato = {
  cabecalho: {
    titulo: "Contato",
    texto:
      "Estamos no centro de Carlos Barbosa. Fale com a nossa equipe pelo WhatsApp ou deixe uma mensagem — respondemos assim que possível.",
  },
  titulo: "Nosso consultório",
  metadados: {
    title: "Contato — Laura Paludo Odontologia",
    description:
      "Endereço, WhatsApp e formulário de contato da Laura Paludo Odontologia, em Carlos Barbosa/RS.",
  },
};
