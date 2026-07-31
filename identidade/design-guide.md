# Identidade visual

> Como a marca aparece em tudo que o MazyOS gera.
> As skills de conteúdo, carrossel e post leem esse arquivo antes de criar qualquer visual.
> Derivado do feed @odontolaurapaludo (linha atual, consolidada desde ~2025).
> Os HEX são aproximações lidas das artes — validar contra o material original da marca.

---

## Cores

- **Fundo principal:** `#F7F3EE` — off-white / creme. Base das artes, das
  "ondas" curvas sobre foto e das molduras.

- **Cor de destaque / CTA:** `#C3A063` — dourado / caramelo. Palavra-chave em
  itálico, monograma "Lp", ícones dos destaques, letreiro da clínica.

- **Texto principal:** `#4A3226` — marrom chocolate. Também nos círculos dos
  destaques e textos de apoio escuros.

- **Fundo alternativo / cards:** `#FFFFFF` — branco puro. Tipografia sobre
  foto, jaleco, paredes 3D do consultório.

- **Bronze escuro:** `#8A6236` — variação do dourado para textos maiores e
  degradês.

- **Acento (uso pontual):** `#E5487F` — rosa/magenta. Só campanhas afetivas
  (Dia das Mães, Namorados) e figurino dela. **Nunca como base.**

- **Cor proibida:** azul e verde "de dentista", vermelho, neon e qualquer alta
  saturação.

---

## Tipografia

Sistema de três níveis, muito consistente:

- **Títulos e destaques:** serifada de alto contraste, quase sempre em
  **itálico**, aplicada só na palavra-forte do título. Família tipo Playfair
  Display / Cormorant / Bodoni. Números grandes também em serifada dourada.

- **Corpo, subtítulos e botões:** sans-serif geométrica leve, caixa alta ou
  baixa com *tracking* aberto. Família tipo Montserrat / Poppins / Jost.

- **Peso do título:** regular a medium — o contraste vem do itálico serifado e
  da cor dourada, nunca de negrito pesado.

- **Sem fonte manuscrita.** O efeito de caligrafia vem do itálico serifado, não
  de script.

---

## Estilo geral

*Soft luxury.* Elegante, feminino e caro, mas morno em vez de frio. Não é
clínico nem hospitalar: quase nada de azul-dental, jaleco genérico ou banco de
imagens — a foto real dela ou do consultório é sempre o fundo.

A assinatura gráfica é a **"onda" de creme translúcido** que entra por baixo ou
pelo topo da foto e carrega o texto, com cantos arredondados e às vezes uma
moldura de linha fina. Resultado: acolhedor e premium ao mesmo tempo — mais
"consultório boutique" que "clínica popular".

**Hierarquia de título fixa:** pergunta ou gancho em sans + **uma** palavra em
serifada itálica dourada (*ronco*, *sedação*, *sorriso*, *estética*,
*idade certa*).

**Sub-linguagem de odontopediatria:** parede com pastilha, urso ilustrado,
pelúcias, jaleco estampado, tons pastel — mantendo a mesma tipografia.

---

## Elementos-chave

- **Bordas:** linha fina dourada, usada como caixa quando o texto está sobre a foto
- **Border-radius dos cards:** generoso, orgânico — a "onda" creme é curva, não retangular
- **Botões:** dourado `#C3A063` com texto claro, ou contorno fino dourado sobre creme
- **Sombras:** suaves e difusas ou ausentes. Nunca sombra dura
- **Marca d'água:** monograma "Lp" em quase toda arte, dourado ou branco, baixa
  opacidade, topo esquerdo ou centro-baixo
- **Fotografia:** retrato médio dela olhando pra câmera, sorrindo, em pé ou
  apoiada na bancada de mármore. Antes/depois em close de boca, foto crua, sem
  filtro pesado, sem seta ou divisória chamativa
- **Corte em foto com pessoa (site):** o slider vertical do site corta a foto
  de forma diferente em cada altura de tela — em telas largas (16:9) o corte é
  vertical. Se a pessoa estiver enquadrada rente ao topo da foto (a maioria dos
  retratos da clínica), usar `objectPosition: "center top"` em vez de
  `"center"`, senão a cabeça é cortada em telas mais largas. Só usar `"center"`
  quando a foto tiver folga real acima da cabeça, ou for de ambiente sem
  pessoa
- **Navegação:** setinha "→" indicando carrossel. Emoji dentro da arte é raro —
  fica na legenda

---

## O que NUNCA fazer

- Azul, verde, vermelho, neon ou alta saturação
- Fundo escuro (houve uma exceção pontual num post de DTM — não repetir)
- Fonte comic/infantil, negrito pesado, fonte condensada de varejo
- Selo de promoção, tarja de preço, "%", "últimas vagas", contagem regressiva
- **Qualquer arte com preço ou tabela de valores**
- Colagem bagunçada, borda grossa, sombra dura
- Stock photo de modelo sorrindo com dentes irreais
- Rosto de paciente em antes/depois sem consentimento — só a boca

---

## Logo

Dois ativos:

- **Monograma "Lp"** *(principal)* — L maiúsculo serifado com o p minúsculo
  encaixado, mais um pequeno traço/ponto abaixo. Usado como marca d'água em
  dourado ou branco, sempre discreto.
- **Wordmark** — "LAURA PALUDO" em serifada espaçada + "odontologia
  especializada" em sans fina embaixo. Aplicado em letras douradas volumétricas
  na parede 3D branca da recepção.

- **Arquivo de origem:** `site/public/imagens/logo.png` — 1024x1024, fundo
  transparente, monograma off-white sólido com o arco inferior íntegro.
- **No site usar sempre `logo-dourado.png`** (`#C3A063`, o mesmo dourado das
  barras de "Nossos diferenciais"). Cor única — o logo **não muda de cor**
  conforme o fundo. `logo-preto.png` continua no repositório como alternativa.
- **Posição no site:** apenas no canto **superior esquerdo**, fixo no topo.
  Não repetir em outras seções, não usar como marca d'água, não colocar no
  rodapé nem no slide final.
- Marca d'água em arte de Instagram é outra história — ver "Elementos-chave".
- **Onde usar:** header do site, slide final do carrossel (CTA), rodapé.
- **Tamanho sugerido:** largura entre 120-200px nos HTMLs.
- **Atenção:** a foto de perfil do Instagram **não** é o logo — é um retrato dela.

---

## Observações adicionais

Fonte: análise do perfil em 29/07/2026. Exceções fora da linha, não repetir:
post de DTM em fundo preto `#111111`, campanha "Nossa Seleção" em cores de
álbum Panini (`#0E2A55`, amarelo, verde) e Julho Laranja em gradiente pêssego
(`#F2A76B`).
