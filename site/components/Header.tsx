"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { clinica } from "@/content/site";
import { useNav } from "@/components/NavigationProvider";
import { MenuOverlay } from "@/components/MenuOverlay";

const MENU_ID = "menu-principal";

/**
 * `paraHome` liga o modo "estou em outra página": o logo volta para a home e o
 * menu navega por URL, em vez de mover o slider.
 */
export function Header({
  paraHome = false,
  fixo = true,
}: { paraHome?: boolean; fixo?: boolean } = {}) {
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const { irPara } = useNav();

  const fechar = () => {
    setAberto(false);
    botaoRef.current?.focus();
  };

  return (
    <>
      {/* Sem faixa de fundo: logo e menu flutuam sobre as seções. Em página de
          rolagem normal ele fica no fluxo e sai de quadro junto com o topo. */}
      <header
        className={cn(
          "pointer-events-none z-[var(--z-header)] flex items-start justify-between",
          // Nas páginas internas a faixa é mais baixa: ela ocupa espaço real no
          // fluxo, em vez de flutuar sobre a seção como na home.
          fixo ? "fixed inset-x-0 top-0 p-7 sm:p-9" : "relative px-7 py-5 sm:px-9 sm:py-6",
        )}
      >
        {/* No desktop cada seção ocupa a tela inteira e o texto nunca passa por
            baixo do header. No celular a página rola normal, então sem esse
            desvanecido o conteúdo cruzaria o logo. */}
        {fixo && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-cream via-cream/85 to-transparent split:hidden"
          />
        )}
        <a
          href={paraHome ? "/" : "#inicio"}
          onClick={
            paraHome
              ? undefined
              : (event) => {
                  event.preventDefault();
                  // O logo fica visível com o menu aberto, então também precisa
                  // fechá-lo. A espera evita o overlay saindo enquanto o slider
                  // se move — mesma pausa usada nos links do menu.
                  if (!aberto) return irPara("inicio");
                  setAberto(false);
                  window.setTimeout(() => irPara("inicio"), 320);
                }
          }
          aria-label={`${clinica.nome} — ir para o início`}
          className="pointer-events-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
        >
          <Image
            src="/imagens/logo-dourado.png"
            alt={`${clinica.nome} ${clinica.assinatura}`}
            width={64}
            height={64}
            preload
            className={cn("w-auto", fixo ? "h-14" : "h-11")}
          />
        </a>

        <button
          ref={botaoRef}
          type="button"
          onClick={() => setAberto((valor) => !valor)}
          aria-expanded={aberto}
          aria-controls={MENU_ID}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className={cn(
            "pointer-events-auto grid size-11 place-items-center",
            "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze",
          )}
        >
          <span className="relative block h-4 w-7">
            <Traco posicao="topo" aberto={aberto} />
            <Traco posicao="meio" aberto={aberto} />
            <Traco posicao="base" aberto={aberto} />
          </span>
        </button>
      </header>

      <MenuOverlay id={MENU_ID} aberto={aberto} onFechar={fechar} paraHome={paraHome} />
    </>
  );
}

const POSICOES = {
  topo: { base: "top-[calc(50%-6px)]", aberto: "translate-y-[6px] rotate-45" },
  meio: { base: "top-1/2", aberto: "opacity-0" },
  base: { base: "top-[calc(50%+6px)]", aberto: "-translate-y-[6px] -rotate-45" },
} as const;

function Traco({
  posicao,
  aberto,
}: {
  posicao: keyof typeof POSICOES;
  aberto: boolean;
}) {
  const { base, aberto: quandoAberto } = POSICOES[posicao];

  return (
    <span
      aria-hidden="true"
      className={cn(
        // Mesmo dourado das barras de "Nossos diferenciais".
        "absolute left-0 block h-[1.5px] w-full origin-center bg-gold",
        "transition-[transform,opacity] duration-[350ms] ease-editorial",
        base,
        aberto && quandoAberto,
      )}
    />
  );
}
