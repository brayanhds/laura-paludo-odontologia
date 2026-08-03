import Image from "next/image";
import { Header } from "@/components/Header";

/**
 * Topo padrão das páginas internas: header e título dividem uma tela cheia, e
 * o hero fica com a sobra via `flex-1` — assim o conteúdo seguinte nunca
 * aparece na entrada, seja qual for a altura da janela.
 *
 * `fundo` põe uma foto atrás do título, apenas nessa faixa: o header fica no
 * creme, acima dela, e o resto da página segue sem imagem.
 */
export function HeroPagina({
  titulo,
  texto,
  fundo,
}: {
  titulo: string;
  texto: string;
  fundo?: { src: string; veu?: string; posicao?: string };
}) {
  return (
    <div className="flex min-h-svh flex-col">
      {/* Sem `fixo`: aqui a página rola e o header sai de quadro com o topo. */}
      <Header paraHome fixo={false} />

      <div className="relative flex flex-1 flex-col justify-center">
        {fundo && (
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            <Image
              src={fundo.src}
              alt=""
              fill
              sizes="100vw"
              preload
              // Ancorado abaixo do centro: sobe a foto dentro do quadro.
              // `posicao` ajusta caso a caso, quando o recorte padrão joga
              // alguma borda da foto em cima do texto.
              style={{ objectFit: "cover", objectPosition: fundo.posicao ?? "center 70%" }}
            />
            {/* Véu leve: mantém a foto legível e ainda dá contraste ao texto. */}
            <div className={`absolute inset-0 ${fundo.veu ?? "bg-cream/45"}`} />
          </div>
        )}

        <div className="relative mx-auto flex w-full max-w-[72rem] flex-col items-center justify-center gap-6 px-8 py-12 text-center sm:px-14 lg:px-20">
          <h1 className="text-balance font-poppins text-[clamp(2.5rem,6vw,4.5rem)] font-semibold uppercase leading-[1.05] tracking-[0.01em] text-brown">
            {titulo}
          </h1>
          <p className="max-w-[48rem] font-display text-[clamp(1.25rem,1.7vw,1.625rem)] italic leading-[1.55] text-muted">
            {texto}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Container das seções abaixo do hero, com a mesma medida do topo. O `pt`
 * repete o respiro que separa o hero do conteúdo na página do consultório —
 * mesma regra em todas as páginas.
 */
export function CorpoPagina({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <div className="mx-auto max-w-[72rem] px-8 pb-24 pt-16 sm:px-14 lg:px-20 lg:pt-24">
        {children}
      </div>
    </main>
  );
}
