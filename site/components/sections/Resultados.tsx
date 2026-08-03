"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { PhotoCarousel } from "@/components/ui/PhotoCarousel";
import {
  Kicker,
  Prose,
  SectionTitle,
  SplitContent,
  SplitSection,
} from "@/components/ui/Split";
import { resultados } from "@/content/site";
import { useSectionReveal } from "@/lib/useSectionReveal";

export function Resultados() {
  const scope = useRef<HTMLDivElement>(null);
  useSectionReveal(scope, "resultados", { y: 18, duration: 0.65 });

  return (
    <SplitSection id="resultados" tone="soft">
      <SplitContent textura>
        <div ref={scope} data-reveal className="flex flex-col gap-8 opacity-0">
          <div className="flex flex-col gap-4">
            <Kicker>{resultados.kicker}</Kicker>
            <SectionTitle>{resultados.titulo}</SectionTitle>
          </div>

          <Prose>{resultados.texto}</Prose>

          <div>
            <Button href={resultados.cta.href}>{resultados.cta.label}</Button>
          </div>
        </div>
      </SplitContent>

      <PhotoCarousel
        fotos={resultados.fotos}
        rotulo="Casos tratados na clínica"
        emoldurado
      />
    </SplitSection>
  );
}
