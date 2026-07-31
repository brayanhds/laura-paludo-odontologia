"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/cn";
import { CarouselArrow } from "@/components/ui/CarouselArrow";

type Foto = { src: string; alt: string; objectPosition?: string };

/**
 * Ocupa a metade da fotografia como qualquer SplitMedia, mas permite passar
 * entre várias imagens. Controles ficam sobre a foto, no canto inferior.
 */
export function PhotoCarousel({ fotos, rotulo }: { fotos: Foto[]; rotulo: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [ativo, setAtivo] = useState(0);

  const voltar = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const avancar = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setAtivo(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi]);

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
    <div
      className="relative h-[52svh] w-full split:h-auto split:min-h-[100svh]"
      role="group"
      aria-roledescription="carrossel"
      aria-label={rotulo}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div ref={emblaRef} className="absolute inset-0 overflow-hidden">
        <div className="flex h-full">
          {fotos.map((foto, indice) => (
            <div key={foto.src} className="relative h-full min-w-0 flex-[0_0_100%]">
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: foto.objectPosition ?? "center" }}
                loading={indice === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-8 z-10 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <CarouselArrow direcao="anterior" rotulo="Foto anterior" onClick={voltar} tom="sobreposto" />
          <CarouselArrow direcao="proximo" rotulo="Próxima foto" onClick={avancar} tom="sobreposto" />
        </div>

        <div className="flex items-center gap-2">
          {fotos.map((foto, indice) => (
            <button
              key={foto.src}
              type="button"
              onClick={() => emblaApi?.scrollTo(indice)}
              aria-label={`Ver foto ${indice + 1} de ${fotos.length}`}
              aria-current={indice === ativo}
              className={cn(
                "size-2 rounded-full border border-cream transition-colors duration-[250ms]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream",
                indice === ativo ? "bg-cream" : "bg-cream/25 hover:bg-cream/60",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
