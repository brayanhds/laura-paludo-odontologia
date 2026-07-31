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
import { espacoKids } from "@/content/site";
import { useSectionReveal } from "@/lib/useSectionReveal";

export function EspacoKids() {
  const scope = useRef<HTMLDivElement>(null);
  useSectionReveal(scope, "kids", { y: 18, duration: 0.65 });

  return (
    <SplitSection id="kids" tone="soft">
      <PhotoCarousel fotos={espacoKids.fotos} rotulo="Fotos do espaço infantil" />

      <SplitContent textura>
        <div
          ref={scope}
          data-reveal
          className="flex flex-col items-center gap-7 text-center opacity-0"
        >
          <div className="flex flex-col items-center gap-4">
            <Kicker>{espacoKids.kicker}</Kicker>
            <SectionTitle>{espacoKids.titulo}</SectionTitle>
          </div>

          <Prose>{espacoKids.texto}</Prose>

          <div>
            <Button href={espacoKids.cta.href}>{espacoKids.cta.label}</Button>
          </div>
        </div>
      </SplitContent>
    </SplitSection>
  );
}
