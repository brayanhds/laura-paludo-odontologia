"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useNav } from "@/components/NavigationProvider";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SectionId } from "@/content/site";

/**
 * Entrada padrão dos blocos de texto: opacidade e um deslocamento vertical
 * curto, uma única vez, quando a seção aparece.
 *
 * O gatilho é o mesmo nos dois modos — o NavigationProvider marca a seção como
 * vista pelo slider (desktop) ou pelo ScrollTrigger (empilhado), então aqui não
 * há lógica duplicada.
 */
export function useSectionReveal(
  scope: React.RefObject<HTMLElement | null>,
  id: SectionId,
  options: { y?: number; duration?: number; stagger?: number; delay?: number } = {},
) {
  const { vistas } = useNav();
  const reduced = useReducedMotion();
  const { y = 18, duration = 0.7, stagger = 0, delay = 0 } = options;
  const visivel = vistas.has(id);

  useGSAP(
    () => {
      // O scope não é descendente de si mesmo: quando ele próprio é o alvo,
      // precisa entrar na lista à mão.
      const proprio = scope.current?.hasAttribute("data-reveal") ? [scope.current] : [];
      const targets = [...proprio, ...gsap.utils.toArray<HTMLElement>("[data-reveal]")];
      if (!targets.length) return;

      if (reduced) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }

      if (!visivel) {
        gsap.set(targets, { opacity: 0, y });
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        { opacity: 1, y: 0, duration, stagger, delay, ease: "power3.out" },
      );
    },
    { scope, dependencies: [visivel, reduced] },
  );
}
