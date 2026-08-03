"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { gsap } from "gsap";
import { cn } from "@/lib/cn";
import { CarouselArrow } from "@/components/ui/CarouselArrow";
import { Kicker, SplitContent, SplitMedia, SplitSection } from "@/components/ui/Split";
import { depoimentos } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function Depoimentos() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start" });
  const [ativo, setAtivo] = useState(0);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(true);
  const anterior = useRef(0);
  const reduced = useReducedMotion();

  const voltar = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const avancar = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      const indice = emblaApi.selectedScrollSnap();
      setAtivo(indice);
      setPodeVoltar(emblaApi.canScrollPrev());
      setPodeAvancar(emblaApi.canScrollNext());

      if (!reduced) {
        const direcao = indice > anterior.current ? 1 : -1;
        const bloco = emblaApi.slideNodes()[indice]?.querySelector("[data-bloco]");
        if (bloco) {
          gsap.fromTo(
            bloco,
            { x: 36 * direcao, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.45, ease: "power2.inOut" },
          );
        }
      }
      anterior.current = indice;
    };

    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, reduced]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      voltar();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      avancar();
    }
  };

  return (
    <SplitSection id="depoimentos">
      <SplitMedia
        src={depoimentos.imagem.src}
        alt={depoimentos.imagem.alt}
        objectPosition={depoimentos.imagem.objectPosition}
      />

      <SplitContent textura>
        <div
          className="flex flex-col items-center gap-8 text-center"
          role="group"
          aria-roledescription="carrossel"
          aria-label="Depoimentos de pacientes"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <Kicker>{depoimentos.kicker}</Kicker>

          {/* `w-full` é obrigatório: o pai é `items-center`, então sem isso a
              largura vira a do conteúdo (a soma dos slides) e o carrossel
              estoura a tela, cortando o depoimento dos dois lados. */}
          <div ref={emblaRef} className="w-full overflow-hidden">
            <div className="flex">
              {depoimentos.itens.map((item, indice) => (
                <div
                  key={item.nome}
                  className="min-w-0 flex-[0_0_100%]"
                  role="group"
                  aria-roledescription="depoimento"
                  aria-label={`${indice + 1} de ${depoimentos.itens.length}`}
                >
                  <figure data-bloco className="flex flex-col items-center gap-5">
                    <p className="font-display text-[2rem] italic leading-none text-bronze">
                      {item.destaque}
                    </p>

                    <blockquote className="text-[1rem] leading-[1.7] sm:text-[0.875rem] sm:leading-[26px] text-muted">
                      {item.texto}
                    </blockquote>

                    <figcaption className="text-[1rem] sm:text-[0.8125rem] text-brown">
                      <span className="font-semibold">{item.nome}</span>
                      <span className="text-muted"> · {item.complemento}</span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <CarouselArrow
                direcao="anterior"
                rotulo="Depoimento anterior"
                onClick={voltar}
                disabled={!podeVoltar}
              />
              <CarouselArrow
                direcao="proximo"
                rotulo="Próximo depoimento"
                onClick={avancar}
                disabled={!podeAvancar}
              />
            </div>

            <div className="flex items-center gap-2.5">
              {depoimentos.itens.map((item, indice) => (
                <button
                  key={item.nome}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(indice)}
                  aria-label={`Ver depoimento de ${item.nome}`}
                  aria-current={indice === ativo}
                  // Área de toque de 44px no celular; o ponto segue com 8px.
                  className={cn(
                    "grid size-11 place-items-center rounded-full sm:size-auto",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block size-2 rounded-full border border-bronze transition-colors duration-[250ms]",
                      indice === ativo ? "bg-bronze" : "bg-transparent hover:bg-bronze/25",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </SplitContent>
    </SplitSection>
  );
}

