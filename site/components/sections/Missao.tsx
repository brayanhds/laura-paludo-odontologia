"use client";

import { useRef } from "react";
import {
  Kicker,
  Prose,
  SectionTitle,
  SplitContent,
  SplitMedia,
  SplitSection,
} from "@/components/ui/Split";
import { missao } from "@/content/site";
import { useSectionReveal } from "@/lib/useSectionReveal";

export function Missao() {
  const scope = useRef<HTMLDivElement>(null);
  useSectionReveal(scope, "missao", { y: 18, duration: 0.7 });

  return (
    <SplitSection id="missao" tone="dark">
      <SplitContent>
        <div
          ref={scope}
          data-reveal
          className="flex flex-col items-center gap-6 text-center opacity-0"
        >
          <Kicker tone="gold">{missao.kicker}</Kicker>
          <SectionTitle tone="cream">{missao.titulo}</SectionTitle>

          <p className="font-display text-[1.375rem] italic leading-[1.5] text-cream/85">
            {missao.frase}
          </p>

          <Prose tone="cream">{missao.texto}</Prose>
        </div>
      </SplitContent>

      <SplitMedia
        src={missao.imagem.src}
        alt={missao.imagem.alt}
        objectPosition={missao.imagem.objectPosition}
      />
    </SplitSection>
  );
}
