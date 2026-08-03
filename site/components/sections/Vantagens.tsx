"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import {
  Kicker,
  SectionTitle,
  SplitContent,
  SplitMedia,
  SplitSection,
} from "@/components/ui/Split";
import { vantagens, type SectionId } from "@/content/site";
import { useNav } from "@/components/NavigationProvider";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function Vantagens() {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { ativa } = useNav();

  /**
   * Registra cada chegada à seção e de onde ela veio. `n` muda a cada entrada
   * — é o que faz a animação rodar de novo. Nada é registrado na saída: mexer
   * nas barras ali faria elas zerarem à vista, enquanto a seção ainda sai.
   */
  const anterior = useRef<SectionId | null>(null);
  const [entrada, setEntrada] = useState({ n: 0, doHero: false });

  useEffect(() => {
    if (ativa === "vantagens") {
      setEntrada((atual) => ({ n: atual.n + 1, doHero: anterior.current === "inicio" }));
    }
    anterior.current = ativa;
  }, [ativa]);

  useGSAP(
    () => {
      const barras = gsap.utils.toArray<HTMLElement>("[data-barra]");
      if (!barras.length) return;

      // Cheia por padrão: antes da primeira entrada, e sempre que a chegada não
      // vier do hero.
      if (reduced || entrada.n === 0 || !entrada.doHero) {
        gsap.set(barras, { scaleX: 1 });
        return;
      }

      // Medido no site de referência: 2s a taxa constante (~0,28px/ms), todas
      // as barras ao mesmo tempo, sem escalonamento e sem desaceleração.
      gsap.fromTo(barras, { scaleX: 0 }, { scaleX: 1, duration: 2, ease: "none" });
    },
    { scope, dependencies: [entrada, reduced] },
  );

  return (
    <SplitSection id="vantagens">
      <SplitContent textura>
        <div ref={scope} className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <Kicker>{vantagens.kicker}</Kicker>
            <SectionTitle>{vantagens.titulo}</SectionTitle>
          </div>

          <ul className="flex flex-col gap-7">
            {vantagens.itens.map((item) => (
              <li key={item.rotulo} className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between gap-6">
                  <span className="font-poppins text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-brown">
                    {item.rotulo}
                  </span>
                  {/* Conta junto com a barra, no mesmo tempo e ritmo. */}
                  <Counter
                    valor={item.valor}
                    secao="vantagens"
                    duracao={2}
                    ease="none"
                    entrada={entrada.n}
                    contar={entrada.doHero}
                    className="shrink-0 text-[0.8125rem] font-semibold text-muted"
                  />
                </div>

                <div className="h-[2px] w-full bg-line">
                  <div
                    data-barra
                    className="h-full origin-left bg-gold"
                    style={{ width: `${item.barra}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div>
            <Button href={vantagens.cta.href}>{vantagens.cta.label}</Button>
          </div>
        </div>
      </SplitContent>

      <SplitMedia
        src={vantagens.imagem.src}
        alt={vantagens.imagem.alt}
        objectPosition={vantagens.imagem.objectPosition}
      />
    </SplitSection>
  );
}
