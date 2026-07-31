"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button";
import {
  Kicker,
  Prose,
  SectionTitle,
  SplitContent,
  SplitMedia,
  SplitSection,
} from "@/components/ui/Split";
import { clinica, hero } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function Hero() {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Roda uma vez no carregamento; a fotografia já entra na posição final.
  useGSAP(
    () => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
      if (reduced) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        targets,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: "power3.out" },
      );
    },
    { scope, dependencies: [reduced] },
  );

  return (
    <SplitSection id="inicio">
      <SplitMedia
        src={hero.imagem.src}
        alt={hero.imagem.alt}
        objectPosition={hero.imagem.objectPosition}
        eager
      />

      <SplitContent textura>
        <div ref={scope} className="flex flex-col gap-7">
          <div data-hero-item className="opacity-0">
            <Kicker>{hero.apoio}</Kicker>
          </div>

          <div data-hero-item className="opacity-0">
            <p className="font-display text-[1.75rem] italic leading-none text-bronze">
              {clinica.responsavel}
            </p>
            <p className="mt-1 text-[0.6875rem] uppercase tracking-kicker text-muted">
              {clinica.assinatura}
            </p>
          </div>

          <div data-hero-item className="opacity-0">
            <SectionTitle as="h1">{hero.titulo}</SectionTitle>
          </div>

          <div data-hero-item className="opacity-0">
            <Prose>{hero.texto}</Prose>
          </div>

          <div data-hero-item className="opacity-0">
            <Button href={hero.cta.href}>{hero.cta.label}</Button>
          </div>
        </div>
      </SplitContent>
    </SplitSection>
  );
}
