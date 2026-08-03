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
export function PhotoCarousel({
  fotos,
  rotulo,
  emoldurado = false,
}: {
  fotos: Foto[];
  rotulo: string;
  /**
   * Mostra a foto inteira, com margem creme em volta, em vez de sangrar até a
   * borda. Usado nos antes/depois: em close macro, ocupar meia tela inteira
   * deixa a imagem agressiva e sem contexto.
   */
  emoldurado?: boolean;
}) {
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
      className={cn(
        // Mesma regra do SplitMedia: no celular a foto vai depois do texto.
        "relative order-2 h-[46svh] w-full split:order-none split:h-auto split:min-h-[100svh]",
        emoldurado && "bg-soft",
      )}
      role="group"
      aria-roledescription="carrossel"
      aria-label={rotulo}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div ref={emblaRef} className="absolute inset-0 overflow-hidden">
        <div className="flex h-full">
          {fotos.map((foto, indice) => (
            <div
              key={foto.src}
              className={cn(
                "h-full min-w-0 flex-[0_0_100%]",
                // Espaço embaixo maior: é onde ficam as setas e os pontinhos.
                emoldurado && "px-10 pb-24 pt-12 lg:px-16 lg:pb-28 lg:pt-16",
              )}
            >
              {/* Invólucro próprio: `fill` se ancora no padding box, então sem
                  ele a margem da moldura não teria efeito. */}
              <div className="relative h-full w-full">
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{
                    objectFit: emoldurado ? "contain" : "cover",
                    objectPosition: foto.objectPosition ?? "center",
                  }}
                  // Todos lazy: nenhum carrossel fica na primeira dobra, então
                  // um `eager` só disputa banda com o que está à vista.
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emoldurado: controles centralizados sob a foto, em tom escuro — sobre
          o creme da moldura o tom claro sumiria. */}
      <div
        className={cn(
          "absolute bottom-8 z-10 flex items-center gap-4",
          emoldurado ? "inset-x-0 justify-center" : "left-8",
        )}
      >
        <div className="flex items-center gap-2">
          <CarouselArrow
            direcao="anterior"
            rotulo="Foto anterior"
            onClick={voltar}
            tom={emoldurado ? "claro" : "sobreposto"}
          />
          <CarouselArrow
            direcao="proximo"
            rotulo="Próxima foto"
            onClick={avancar}
            tom={emoldurado ? "claro" : "sobreposto"}
          />
        </div>

        <div className="flex items-center gap-2">
          {fotos.map((foto, indice) => (
            <button
              key={foto.src}
              type="button"
              onClick={() => emblaApi?.scrollTo(indice)}
              aria-label={`Ver foto ${indice + 1} de ${fotos.length}`}
              aria-current={indice === ativo}
              // A área de toque é o botão (44px); o ponto visual continua
              // com 8px dentro dele.
              className={cn(
                "grid size-11 place-items-center rounded-full sm:size-auto sm:p-0",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                emoldurado ? "focus-visible:outline-bronze" : "focus-visible:outline-cream",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block size-2 rounded-full border transition-colors duration-[250ms]",
                  emoldurado
                    ? cn(
                        "border-bronze",
                        indice === ativo ? "bg-bronze" : "bg-transparent hover:bg-bronze/30",
                      )
                    : cn(
                        "border-cream",
                        indice === ativo ? "bg-cream" : "bg-cream/25 hover:bg-cream/60",
                      ),
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
