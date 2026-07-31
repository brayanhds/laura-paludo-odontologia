"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button";
import {
  Kicker,
  SectionTitle,
  SplitContent,
  SplitMedia,
  SplitSection,
} from "@/components/ui/Split";
import { vantagens } from "@/content/site";
import { useNav } from "@/components/NavigationProvider";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function Vantagens() {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { vistas } = useNav();
  const visivel = vistas.has("vantagens");

  useGSAP(
    () => {
      const barras = gsap.utils.toArray<HTMLElement>("[data-barra]");
      if (!barras.length) return;

      if (reduced) {
        gsap.set(barras, { scaleX: 1 });
        return;
      }

      if (!visivel) {
        gsap.set(barras, { scaleX: 0 });
        return;
      }

      gsap.fromTo(
        barras,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.15, stagger: 0.12, ease: "power3.out" },
      );
    },
    { scope, dependencies: [visivel, reduced] },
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
                  <span className="shrink-0 text-[0.8125rem] font-semibold text-muted">
                    {item.valor}
                  </span>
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
