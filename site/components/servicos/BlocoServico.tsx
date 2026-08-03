"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { BlocoServico as Bloco } from "@/content/servicos";

/**
 * Foto e abas lado a lado. O lado da foto alterna a cada bloco — por isso
 * `espelhado`, controlado por quem renderiza a lista.
 */
export function BlocoServico({
  bloco,
  espelhado = false,
}: {
  bloco: Bloco;
  espelhado?: boolean;
}) {
  const [ativa, setAtiva] = useState(0);
  const base = useId();
  const abasRef = useRef<Array<HTMLButtonElement | null>>([]);

  // Setas percorrem as abas, como manda o padrão de tablist.
  const onKeyDown = (evento: React.KeyboardEvent) => {
    const total = bloco.abas.length;
    const passo =
      evento.key === "ArrowRight" ? 1 : evento.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    evento.preventDefault();
    const proxima = (ativa + passo + total) % total;
    setAtiva(proxima);
    abasRef.current[proxima]?.focus();
  };

  return (
    <section
      className={cn(
        "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
        espelhado && "lg:[&>*:first-child]:order-2",
      )}
    >
      <Foto imagem={bloco.imagem} />

      <div>
        <div
          role="tablist"
          aria-label={`Serviços — ${bloco.abas[0].rotulo}`}
          onKeyDown={onKeyDown}
          className="flex flex-wrap gap-2"
        >
          {bloco.abas.map((aba, i) => (
            <button
              key={aba.rotulo}
              ref={(el) => {
                abasRef.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-aba-${i}`}
              aria-selected={i === ativa}
              aria-controls={`${base}-painel-${i}`}
              tabIndex={i === ativa ? 0 : -1}
              onClick={() => setAtiva(i)}
              className={cn(
                // `min-h-11`: com py-3 a aba dava 43px, um pixel abaixo do
                // alvo de toque confortável.
                "flex min-h-11 items-center border px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-kicker",
                "transition-colors duration-[250ms] ease-editorial",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
                i === ativa
                  ? "border-bronze bg-bronze text-cream"
                  : "border-line text-muted hover:border-bronze hover:text-bronze",
              )}
            >
              {aba.rotulo}
            </button>
          ))}
        </div>

        {bloco.abas.map((aba, i) => (
          <div
            key={aba.rotulo}
            role="tabpanel"
            id={`${base}-painel-${i}`}
            aria-labelledby={`${base}-aba-${i}`}
            hidden={i !== ativa}
            className="mt-6 flex flex-col gap-4"
          >
            {aba.paragrafos.map((paragrafo) => (
              <p key={paragrafo} className="text-[1rem] leading-[1.7] sm:text-[0.875rem] sm:leading-[26px] text-muted">
                {paragrafo}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Foto({ imagem }: { imagem: Bloco["imagem"] }) {
  if (!imagem.src) {
    return (
      <div
        className={cn(
          "flex aspect-[4/3] w-full items-center justify-center",
          "border border-dashed border-line bg-soft p-8 text-center",
        )}
      >
        <p className="max-w-[22rem] text-[1rem] sm:text-[0.8125rem] leading-[1.6] text-muted">
          <span className="block text-[0.625rem] font-semibold uppercase tracking-kicker text-bronze">
            Espaço reservado
          </span>
          <span className="mt-2 block">{imagem.nota}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full">
      <Image
        src={imagem.src}
        alt={imagem.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        loading="lazy"
        style={{ objectFit: "cover", objectPosition: imagem.objectPosition ?? "center" }}
      />
    </div>
  );
}
