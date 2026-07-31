"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import {
  Prose,
  SectionTitle,
  SplitContent,
  SplitMedia,
  SplitSection,
} from "@/components/ui/Split";
import { diferenciais } from "@/content/site";
import { useSectionReveal } from "@/lib/useSectionReveal";

export function Diferenciais() {
  const scope = useRef<HTMLDivElement>(null);
  useSectionReveal(scope, "diferenciais", { y: 18, duration: 0.65 });

  return (
    <SplitSection id="diferenciais">
      <SplitMedia
        src={diferenciais.imagem.src}
        alt={diferenciais.imagem.alt}
        objectPosition={diferenciais.imagem.objectPosition}
      />

      <SplitContent textura>
        <div
          ref={scope}
          data-reveal
          className="flex flex-col items-center gap-7 text-center opacity-0"
        >
          <SectionTitle>{diferenciais.titulo}</SectionTitle>

          <Prose>
            {diferenciais.texto}{" "}
            <a
              href={diferenciais.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bronze underline decoration-line underline-offset-4 transition-colors duration-[250ms] hover:decoration-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              {diferenciais.linkTexto}
            </a>
            .
          </Prose>

          <div>
            <Button href={diferenciais.cta.href}>{diferenciais.cta.label}</Button>
          </div>
        </div>
      </SplitContent>
    </SplitSection>
  );
}
