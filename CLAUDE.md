# MazyOS — Sistema operacional do negócio

Sua empresa roda em cima desse arquivo. Aqui ficam as regras de operação
do MazyOS — como o Claude lê o contexto, aprende com correções, mantém
tudo atualizado e cria skills novas conforme a operação evolui.

Esse arquivo é editável. Quando o `/instalar` rodar, ele complementa o
final dessa página com as regras específicas do seu negócio.

---

## Contexto do negócio

No início de toda conversa, ler os seguintes arquivos (quando existirem
e estiverem preenchidos):

1. `_memoria/empresa.md` — quem é o usuário, o que faz, como funciona o negócio
2. `_memoria/preferencias.md` — tom de voz, estilo de escrita, o que evitar
3. `_memoria/estrategia.md` — foco atual, prioridades, prazos

Usar essas informações como base pra qualquer resposta ou decisão. Ao
sugerir prioridades, formatos ou abordagens, considerar o foco atual
descrito em `estrategia.md`.

Pra qualquer tarefa visual (carrossel, post, landing page), consultar
`identidade/design-guide.md` como referência de estilo.

Não é necessário listar o que foi lido nem confirmar a leitura. Apenas
usar o contexto naturalmente.

---

## Fluxo de trabalho

Antes de executar qualquer tarefa, verificar se existe skill relevante
em `.claude/skills/`. Se encontrar, seguir as instruções da skill. Se
não encontrar, executar a tarefa normalmente.

Ao concluir uma tarefa que não tinha skill mas parece repetível (o
usuário provavelmente vai pedir de novo no futuro), perguntar:

> "Isso pode virar uma skill pra próxima vez. Quer que eu crie?"

Não perguntar pra tarefas pontuais ou perguntas simples. Só quando o
padrão de repetição for claro.

---

## Aprender com correções

Quando o usuário corrigir algo, melhorar uma resposta ou dar uma
instrução que parece permanente (frases como "na verdade é assim", "não
faça mais isso", "prefiro assim", "sempre que...", "evita...", "da
próxima vez..."), perguntar:

> "Quer que eu salve isso pra não precisar repetir?"

Se sim, identificar onde faz mais sentido salvar:

- **Sobre o negócio** (clientes, serviços, mercado) → `_memoria/empresa.md`
- **Sobre preferências e estilo** (tom de voz, formato, o que evitar) → `_memoria/preferencias.md`
- **Sobre prioridades e foco** (projetos, metas, prazos) → `_memoria/estrategia.md`
- **Regra de comportamento nessa pasta** → próprio `CLAUDE.md`

Salvar com uma linha nova clara, sem reformatar o arquivo inteiro.
Confirmar mostrando a linha adicionada.

Não perguntar se a correção for óbvia de contexto imediato (ex: "na
verdade o arquivo se chama X"). Só perguntar quando a informação tiver
valor duradouro.

---

## Manter contexto atualizado

Ao terminar uma tarefa que mudou algo relevante (cliente novo, skill
nova, mudança de foco, processo novo, ferramenta instalada, estrutura
alterada), perguntar:

> "Isso mudou algo no teu contexto. Quer que eu atualize a memória?"

Se sim, identificar o que atualizar:

- **Cliente, serviço, ferramenta, equipe** → `_memoria/empresa.md`
- **Mudança de prioridade ou foco** → `_memoria/estrategia.md`
- **Tom ou estilo** → `_memoria/preferencias.md`
- **Pasta, regra de organização, skill criada** → `CLAUDE.md`
- **Visual (cores, fontes, logo)** → `identidade/design-guide.md`

Mostrar o que vai mudar antes de salvar. Não reformatar o arquivo
inteiro, só adicionar ou editar a linha relevante.

**Quando NÃO perguntar:**
- Tarefas pontuais sem impacto no contexto (escrever um email avulso, criar um post)
- Perguntas simples ou conversas sem ação
- Mudanças já salvas pelo bloco "Aprender com correções"

**Dica:** rode `/atualizar` pra uma varredura completa quando houver dúvida.

---

## Criação de skills

Quando o usuário pedir skill nova:

1. Verificar se existe template relevante em `templates/skills/`. Se
   existir, usar como base e adaptar pro contexto
2. Perguntar se é específica desse projeto ou útil em qualquer:
   - Específica → `.claude/skills/nome-da-skill/SKILL.md` (local)
   - Universal → `~/.claude/skills/nome-da-skill/SKILL.md` (global)
3. Ler `_memoria/empresa.md` e `_memoria/preferencias.md` pra calibrar
   o conteúdo da skill ao contexto do negócio
4. Se a skill precisar de arquivos de apoio (templates, exemplos),
   criar dentro da pasta da skill
5. Seguir o fluxo da skill-creator nativa do Claude Code

---
---

# Laura Paludo Odontologia — perfil: empresa

> Bloco adicionado pelo `/instalar` em 29/07/2026. Molde de **empresa
> estruturada** adaptado a uma clínica: equipe multidisciplinar, sem setores
> administrativos separados.

## O que é esse workspace

Operação da Laura Paludo Odontologia. Aqui ficam a memória da clínica, a
identidade da marca, o conteúdo publicado e o site.

**Estrutura de pastas:**
- `_memoria/` — quem é a clínica, como falamos, foco atual
- `identidade/` — marca aplicada em tudo que o sistema gera
- `marketing/` — conteúdo, carrosséis, campanhas, mídia paga
- `site/` — o site da clínica *(criar quando começar)*
- `saidas/` — documentos pontuais, emails
- `dados/` — arquivos a analisar (exports de ads, planilhas)
- `scripts/` — automações

## Sobre a clínica

Laura Paludo Odontologia é uma clínica odontológica multidisciplinar em Carlos
Barbosa/RS. Atende Carlos Barbosa e a Serra Gaúcha, com equipe de 11 pessoas —
especialista dedicado por área, três modalidades de sedação no consultório e
atendimento infantil humanizado, incluindo crianças com TEA.

Detalhe completo de equipe, serviços, público e contato: `_memoria/empresa.md`.

## O que mais fazemos aqui

- Conteúdo para Instagram (~2 publicações/semana: arte gráfica, reel falado,
  caso clínico)
- Páginas e textos do site
- Respostas a avaliações e mensagens de pacientes

## Tom de voz

Informal-culto: frase curta, parágrafo de uma linha, "você" com o paciente e
"nossa equipe" para se posicionar. Emoji comedido no fim da frase. Regras
completas e vocabulário da casa em `_memoria/preferencias.md` — **ler antes de
escrever qualquer texto público.**

**Nunca:** preço ou tabela de valores, promessa de resultado, superlativo,
urgência/escassez, comparação com concorrente, rosto de paciente em
antes/depois sem consentimento.

## Regras do sistema

- Toda peça visual passa por `identidade/design-guide.md` antes de existir.
  A paleta é creme + dourado + marrom. Azul e verde "de dentista" são proibidos.
- Nenhum material gerado aqui cita valor, faixa de preço ou promete resultado.
  Quando o assunto for investimento, remeter à avaliação individualizada.
- Antes/depois: só a boca, salvo consentimento explícito do paciente.
- Termo técnico (DTM, ATM, avanço mandibular, interceptativa) sempre vem
  traduzido na frase seguinte.
- Conteúdo do site salvar em `site/`; carrossel e post em `marketing/`.
- Dados marcados como "não informado" em `_memoria/empresa.md` (CRO, horário,
  convênios) **não podem ser inventados** — pedir para a clínica.

## Ferramentas conectadas

- [ ] Google Meu Negócio
- [ ] Google Ads
- [ ] Meta Ads
- [ ] Gmail
- [ ] Google Calendar / agenda online

*(Marcar conforme for instalando os MCPs)*
