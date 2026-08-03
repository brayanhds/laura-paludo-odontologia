/**
 * Todo o conteúdo editável da homepage.
 *
 * Dados entre colchetes ([HORÁRIO DE ATENDIMENTO], [REGISTRO PROFISSIONAL]...)
 * ainda não foram fornecidos pela clínica — substituir aqui, em nenhum outro lugar.
 */

export const SECTIONS = [
  { id: "inicio", label: "Início" },
  { id: "vantagens", label: "Vantagens" },
  { id: "kids", label: "Espaço kids" },
  { id: "missao", label: "Missão" },
  { id: "diferenciais", label: "Diferenciais" },
  { id: "resultados", label: "Resultados" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "contato", label: "Contato" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

/**
 * O menu não espelha mais o `SECTIONS`: uma entrada pode apontar para uma
 * seção da home (`secao`) ou para uma página própria (`href`). `SECTIONS`
 * continua sendo a lista do slider — mexer nele muda o que a home mostra.
 *
 * Para transformar um item em página: trocar `secao` por `href`.
 */
export type MenuItem =
  | { label: string; secao: SectionId }
  | { label: string; href: string };

export const MENU: MenuItem[] = [
  { label: "Início", href: "/" },
  { label: "Nossa equipe", href: "/equipe" },
  { label: "Nosso consultório", href: "/consultorio" },
  { label: "Serviços", href: "/servicos" },
  { label: "Contato", href: "/contato" },
];

export const clinica = {
  nome: "Laura Paludo",
  assinatura: "odontologia especializada",
  responsavel: "Dra. Laura Paludo",
  registro: "[REGISTRO PROFISSIONAL]",
  endereco: {
    linha1: "Avenida Ivo Tramontina, 64 — Sala 301",
    linha2: "Carlos Barbosa/RS — CEP 95185-000",
  },
  telefone: "[TELEFONE]",
  whatsapp: "+55 54 99706-3411",
  whatsappUrl: "https://wa.me/5554997063411",
  email: "[E-MAIL]",
  horario: "[HORÁRIO DE ATENDIMENTO]",
  // Trocar a URL abaixo para reposicionar o mapa.
  mapaUrl:
    "https://www.google.com/maps?q=Avenida+Ivo+Tramontina,+64,+Carlos+Barbosa,+RS,+95185-000&output=embed",
};

export const hero = {
  apoio: "Carlos Barbosa · Serra Gaúcha",
  titulo: "Odontologia especializada, do primeiro dente ao sorriso completo",
  texto:
    "Nossa equipe reúne um especialista dedicado para cada área, em um consultório pensado sala por sala para que você se sinta acolhido em todas as etapas do tratamento.",
  cta: { label: "Fale com a nossa equipe", href: "https://wa.me/5554997063411" },
  imagem: {
    src: "/imagens/laura-paludo-hero.jpg",
    alt: "Dra. Laura Paludo em pé no consultório, de jaleco branco",
    // A foto já começa rente ao topo da cabeça: em telas baixas o corte tem de
    // sair todo por baixo, senão some a cabeça.
    objectPosition: "center top",
  },
};

export const vantagens = {
  kicker: "Por que a nossa clínica",
  titulo: "Nossos diferenciais",
  // `valor` acompanha a barra: é o próprio preenchimento, não um dado sobre a
  // clínica. `barra` é o quanto a barra avança (0–100).
  itens: [
    { rotulo: "Equipe multidisciplinar", valor: "100%", barra: 100 },
    { rotulo: "Três modalidades de sedação", valor: "100%", barra: 100 },
    { rotulo: "Sala preparada para TEA", valor: "100%", barra: 100 },
    { rotulo: "Atendimento infantil humanizado", valor: "100%", barra: 100 },
  ],
  // A página /servicos ainda não existe — criar antes de publicar.
  cta: { label: "Ver nossos serviços", href: "/servicos" },
  imagem: {
    src: "/imagens/espaco/espaco-03.jpg",
    alt: "Consultório da clínica com bancada de mármore e espelho oval",
    objectPosition: "center",
  },
};

export const espacoKids = {
  kicker: "Odontopediatria",
  titulo: "Um espaço só deles",
  texto:
    "A sala infantil foi pensada para que a criança chegue e reconheça o lugar como dela. O aparelho ganha o tema que ela escolher, e o atendimento respeita o tempo de cada uma — inclusive de crianças com TEA e outras atipias, que contam com salas de luz suave e tons neutros.",
  cta: { label: "Agende a primeira consulta", href: "https://wa.me/5554997063411" },
  fotos: [
    {
      src: "/imagens/espaco/espaco-02.jpg",
      alt: "Sala de odontopediatria com parede lilás, urso ilustrado e cadeira temática",
      objectPosition: "center",
    },
    {
      src: "/imagens/kids/criancas-01.jpg",
      alt: "Odontopediatra da equipe sentada na sala infantil, segurando um boneco de pelúcia",
      objectPosition: "center top",
    },
    {
      src: "/imagens/kids/criancas-02.jpg",
      alt: "Cadeira odontológica infantil com bichos de pelúcia e escova de dentes",
      objectPosition: "center",
    },
  ],
};

export const missao = {
  kicker: "Nosso compromisso",
  titulo: "Nossa missão",
  frase: "Cuidar também é uma forma de acolher.",
  texto:
    "Cada caso começa por um diagnóstico cuidadoso e um planejamento feito sob medida. Nossa equipe acompanha você em cada etapa, respeitando o seu tempo e explicando cada decisão do tratamento.",
  imagem: {
    src: "/imagens/espaco/espaco-06.jpg",
    alt: "Consultório com cadeira odontológica ao lado de janela ampla",
    objectPosition: "center",
  },
};

export const diferenciais = {
  titulo: "Sinta a diferença",
  texto:
    "Do tratamento de ronco e apneia à reabilitação com implantes, cada área tem um especialista dedicado. As três modalidades de sedação disponíveis no próprio consultório tornam possível tratar quem convive com medo de dentista.",
  linkTexto: "Converse com a nossa equipe pelo WhatsApp",
  linkHref: "https://wa.me/5554997063411",
  cta: { label: "Agende sua avaliação", href: "https://wa.me/5554997063411" },
  imagem: {
    src: "/imagens/espaco/teste.jpg",
    alt: "Paciente sorrindo em frente ao espelho, comparando o tom dos dentes com a escala de cor",
    objectPosition: "center",
  },
};

export const resultados = {
  kicker: "Casos reais",
  titulo: "Resultados",
  texto:
    "Cada resultado nasce de uma avaliação individualizada. As imagens mostram casos tratados na clínica, publicados com autorização dos pacientes.",
  // `valor` numérico dispara a contagem; texto entre colchetes é exibido direto.
  itens: [
    { valor: "[RESULTADO 1]", descricao: "[DESCRIÇÃO DO RESULTADO 1]" },
    { valor: "[RESULTADO 2]", descricao: "[DESCRIÇÃO DO RESULTADO 2]" },
    { valor: "[RESULTADO 3]", descricao: "[DESCRIÇÃO DO RESULTADO 3]" },
  ],
  cta: { label: "Avalie o seu caso", href: "https://wa.me/5554997063411" },
  // Casos reais, em close da boca — nunca o rosto, conforme o design-guide.
  // Em cada foto o antes fica em cima e o depois embaixo.
  fotos: [
    {
      src: "/imagens/resultados/resultado-01-corrigido.jpg",
      alt: "Antes e depois de reabilitação estética: dentes escurecidos e desalinhados acima, sorriso reconstruído abaixo",
      objectPosition: "center",
    },
    {
      src: "/imagens/resultados/resultado-02.jpg",
      alt: "Antes e depois de tratamento estético: dentes manchados e desgastados acima, forma e cor uniformizadas abaixo",
      objectPosition: "center",
    },
    {
      src: "/imagens/resultados/resultado-03.jpg",
      alt: "Antes e depois de reabilitação: dentes desgastados e amarelados acima, arcada reconstruída abaixo",
      objectPosition: "center",
    },
    {
      src: "/imagens/resultados/resultado-04.jpg",
      alt: "Antes e depois de estética do sorriso: dentes com tons desiguais acima, cor e formato harmonizados abaixo",
      objectPosition: "center",
    },
  ],
};

export const depoimentos = {
  kicker: "Quem já passou por aqui",
  imagem: {
    src: "/imagens/teste.jpg",
    alt: "Homem sorrindo em frente a uma parede geométrica clara",
    // Foto com pessoa e cabeça rente ao topo: ancorar no topo para o corte
    // vertical (em telas mais largas) sair sempre por baixo, nunca na cabeça.
    objectPosition: "center top",
  },
  itens: [
    {
      destaque: "Impecável",
      texto:
        "O atendimento é impecável. Tanto a Dra. Laura quanto a sua equipe são muito atenciosas, com muito profissionalismo e coerência no seu trabalho para melhor atender os pacientes, passando as orientações de forma organizada e eficaz, prezando sempre o bem-estar de cada um, tornando um ambiente acolhedor, confortável e com muita tecnologia para facilitar os tratamentos de qualquer paciente. Recomendo muito!",
      nome: "Lauren Campos De Lima",
      complemento: "Paciente",
    },
    {
      destaque: "Excepcional",
      texto:
        "Atendimento excepcional! A equipe é extremamente profissional, atenciosa e detalhista nas orientações. O ambiente é acolhedor, bem organizado e conta com tecnologia de última geração. E o mais importante é que saímos de lá com um sorrisão no rosto! Super recomendo!",
      nome: "Diego Pasa",
      complemento: "Paciente",
    },
    {
      destaque: "Maravilhosa",
      texto:
        "Maravilhosa, meu pequeno Pietro tem um certo trauma de dentista, só no olhar para a cadeira ele entrava em pânico, mas me surpreendeu, ele até colaborou com a dentista por si. Maravilhosa, deixou tudo no tempo dele. Por ele ser uma criança que temos que ter mais cuidado especial, ele se saiu super bem. Sem traumas, sem medo. Estão de Parabéns.",
      nome: "Gleice Ramos",
      complemento: "Mãe de paciente",
    },
    {
      destaque: "Autoestima",
      texto:
        "Passando aqui só para deixar meu agradecimento por devolver minha autoestima, foi muito além das minhas expectativas, só tenho a agradecer.",
      nome: "Silvana Dietzmann",
      complemento: "Paciente",
    },
  ],
};

export const contato = {
  kicker: "Onde nos encontrar",
  titulo: "Nosso consultório",
  formulario: {
    titulo: "Envie uma mensagem",
    envio: "Enviar mensagem",
  },
};

export const metadados = {
  title: "Laura Paludo — Odontologia especializada em Carlos Barbosa/RS",
  description:
    "Clínica odontológica multidisciplinar em Carlos Barbosa. Especialista dedicado por área, três modalidades de sedação no consultório e atendimento infantil humanizado.",
  url: "https://laurapaludo.com.br",
};
