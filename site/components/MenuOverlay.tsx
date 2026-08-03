"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { cn } from "@/lib/cn";
import { MENU, type SectionId } from "@/content/site";
import { pauseScroll, resumeScroll } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useNav } from "@/components/NavigationProvider";

type Props = {
  aberto: boolean;
  onFechar: () => void;
  id: string;
  /**
   * Fora da home as seções não existem no documento: o link vira navegação
   * comum para `/#secao` em vez de mover o slider.
   */
  paraHome?: boolean;
};

export function MenuOverlay({ aberto, onFechar, id, paraHome = false }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const listaRef = useRef<HTMLUListElement>(null);
  const { ativa, irPara } = useNav();
  const reduced = useReducedMotion();

  // Trava a rolagem enquanto o overlay está aberto.
  useEffect(() => {
    if (!aberto) return;
    pauseScroll();
    document.body.style.overflow = "hidden";
    return () => {
      resumeScroll();
      document.body.style.overflow = "";
    };
  }, [aberto]);

  // Escape fecha; Tab circula apenas dentro dos links.
  useEffect(() => {
    if (!aberto) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onFechar();
        return;
      }
      if (event.key !== "Tab") return;

      const focaveis = listaRef.current?.querySelectorAll<HTMLAnchorElement>("a");
      if (!focaveis?.length) return;

      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      const atual = document.activeElement;

      if (event.shiftKey && atual === primeiro) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && atual === ultimo) {
        event.preventDefault();
        primeiro.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    listaRef.current?.querySelector("a")?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [aberto, onFechar]);

  useGSAP(
    () => {
      if (!scope.current) return;
      const links = gsap.utils.toArray<HTMLElement>("[data-link]");

      if (reduced) {
        gsap.set(scope.current, { opacity: aberto ? 1 : 0 });
        gsap.set(links, { opacity: 1, x: 0 });
        return;
      }

      if (aberto) {
        gsap
          .timeline()
          // Entrada pela esquerda, um item de cada vez. O stagger é maior que a
          // metade da duração, então dá para ver cada linha chegar sozinha.
          .fromTo(scope.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power3.out" })
          .fromTo(
            links,
            { opacity: 0, x: -60 },
            { opacity: 1, x: 0, duration: 0.55, stagger: 0.09, ease: "power3.out" },
            "-=0.2",
          );
      } else {
        // Saída na mesma direção, do último para o primeiro.
        gsap
          .timeline()
          .to(links, { opacity: 0, x: -60, duration: 0.25, stagger: { each: 0.04, from: "end" }, ease: "power3.in" })
          .to(scope.current, { opacity: 0, duration: 0.3, ease: "power3.out" }, "-=0.15");
      }
    },
    { scope, dependencies: [aberto, reduced] },
  );

  const navegar = (secao: SectionId) => {
    onFechar();
    // Deixa o overlay sair antes de mover, para as duas animações não brigarem.
    window.setTimeout(() => irPara(secao), reduced ? 0 : 320);
  };

  return (
    <div
      id={id}
      ref={scope}
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      onClick={onFechar}
      className={cn(
        "fixed inset-0 z-[var(--z-menu)] flex items-center justify-center bg-cream/95 opacity-0",
        aberto ? "pointer-events-auto" : "pointer-events-none",
      )}
      {...(!aberto && { inert: true })}
    >
      <nav onClick={(event) => event.stopPropagation()}>
        <ul ref={listaRef} className="flex flex-col items-center gap-7 text-center">
          {MENU.map((item) => {
            // Item de página navega por URL; item de seção move o slider —
            // salvo quando estamos fora da home, onde ele também vira URL.
            const paraPagina = "href" in item;
            const destaque = !paraPagina && ativa === item.secao;

            return (
              <li key={item.label} data-link className="opacity-0">
                <a
                  href={
                    paraPagina
                      ? item.href
                      : paraHome
                        ? `/#${item.secao}`
                        : `#${item.secao}`
                  }
                  onClick={
                    paraPagina || paraHome
                      ? undefined
                      : (event) => {
                          event.preventDefault();
                          navegar(item.secao);
                        }
                  }
                  className={cn(
                    // O texto dava 33px de altura; o `inline-flex` com altura
                    // mínima leva a área tocável a 44 sem afastar os itens.
                    "inline-flex min-h-11 items-center",
                    "text-[clamp(1.5rem,3vw,2.25rem)] font-medium uppercase tracking-title",
                    "transition-colors duration-[250ms]",
                    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze",
                    "hover:text-bronze",
                    destaque ? "text-bronze" : "text-brown",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
