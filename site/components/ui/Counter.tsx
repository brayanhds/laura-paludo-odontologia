"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useNav } from "@/components/NavigationProvider";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SectionId } from "@/content/site";

/** Separa "1.200+" em prefixo, número e sufixo. Sem número, retorna null. */
function parse(valor: string) {
  const match = valor.match(/^(\D*?)([\d.,]+)(\D*)$/);
  if (!match) return null;

  const [, prefixo, corpo, sufixo] = match;
  const numero = Number(corpo.replace(/\./g, "").replace(",", "."));
  if (!Number.isFinite(numero)) return null;

  return { prefixo, numero, sufixo, agrupado: corpo.includes(".") };
}

/**
 * Conta de zero até o valor quando entra na viewport. Placeholders como
 * "[RESULTADO 1]" não têm número e são exibidos direto, sem contagem.
 */
export function Counter({
  valor,
  secao,
  className,
  duracao = 1.3,
  ease = "power2.out",
  entrada,
  contar = false,
}: {
  valor: string;
  secao: SectionId;
  className?: string;
  /** Em Vantagens acompanha a barra, que roda em 2s lineares. */
  duracao?: number;
  ease?: string;
  /**
   * Modo controlado: a seção decide quando recontar. `entrada` muda a cada
   * chegada e `contar` diz se aquela chegada deve animar. Sem `entrada`, vale
   * o modo automático — conta uma vez, quando a seção é vista.
   */
  entrada?: number;
  contar?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { vistas } = useNav();
  const parsed = parse(valor);
  const controlado = entrada !== undefined;
  const anima = controlado ? contar : vistas.has(secao);

  useGSAP(
    () => {
      if (!parsed || !ref.current || reduced) return;

      const format = (n: number) =>
        parsed.agrupado
          ? Math.round(n).toLocaleString("pt-BR")
          : String(Math.round(n));

      if (!anima) {
        // No modo controlado, não contar significa mostrar o valor final —
        // nunca zerar, senão o número piscaria na saída da seção.
        if (controlado) {
          ref.current.textContent = `${parsed.prefixo}${format(parsed.numero)}${parsed.sufixo}`;
        }
        return;
      }

      const alvo = { v: 0 };

      gsap.to(alvo, {
        v: parsed.numero,
        duration: duracao,
        ease,
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = `${parsed.prefixo}${format(alvo.v)}${parsed.sufixo}`;
          }
        },
      });
    },
    { dependencies: [reduced, anima, valor, duracao, ease, entrada, controlado] },
  );

  if (!parsed) {
    return <span className={className}>{valor}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {reduced ? valor : `${parsed.prefixo}0${parsed.sufixo}`}
    </span>
  );
}
