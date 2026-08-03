import Image from "next/image";
import { cn } from "@/lib/cn";
import type { SectionId } from "@/content/site";

/** Seção de tela cheia dividida em duas metades. */
export function SplitSection({
  id,
  tone = "cream",
  className,
  children,
}: {
  id: SectionId;
  tone?: "cream" | "soft" | "dark";
  className?: string;
  children: React.ReactNode;
}) {
  const TONES = {
    cream: "bg-cream",
    soft: "bg-soft",
    dark: "bg-dark",
  } as const;

  const CORES = {
    cream: "var(--color-cream)",
    soft: "var(--color-soft)",
    dark: "var(--color-dark)",
  } as const;

  return (
    <section
      id={id}
      data-section={id}
      // No slider a seção fica absoluta cobrindo a tela, então o fundo precisa
      // viver nas metades — senão ela tapa a seção vizinha durante a troca.
      style={{ "--tone-bg": CORES[tone] } as React.CSSProperties}
      className={cn(
        "grid min-h-[100svh] grid-cols-1 split:grid-cols-2",
        TONES[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * Metade ocupada pela fotografia: sem margem, sem raio, sem sombra, colada nas
 * bordas. Altura fixa no empilhado para não haver salto de layout.
 */
export function SplitMedia({
  src,
  alt,
  objectPosition = "center",
  eager = false,
}: {
  src: string;
  alt: string;
  objectPosition?: string;
  eager?: boolean;
}) {
  return (
    // `order-2` no empilhado: no celular a promessa vem sempre antes da foto,
    // seja qual for a ordem no JSX. `split:order-none` devolve a ordem do
    // documento no desktop, onde a foto alterna de lado entre as seções.
    <div className="relative order-2 h-[46svh] w-full split:order-none split:h-auto split:min-h-[100svh]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 900px) 100vw, 50vw"
        style={{ objectFit: "cover", objectPosition }}
        {...(eager ? { preload: true } : { loading: "lazy" })}
      />
    </div>
  );
}

/** Metade de texto: bloco centralizado na vertical, com largura de leitura. */
export function SplitContent({
  className,
  innerClassName,
  textura = false,
  children,
}: {
  className?: string;
  innerClassName?: string;
  /** Textura geométrica sutil de linhas, igual ao bloco de contato. */
  textura?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        // `justify-center`: o bloco tem largura máxima, então em tela larga ele
        // para de crescer — sem isso ficaria colado na borda esquerda da metade.
        // `pt-28` no celular: o header é fixo na home e cobriria o topo do
        // texto, que agora vem primeiro. No desktop volta ao py-20 de sempre.
        "flex items-center justify-center px-8 pb-14 pt-28 sm:px-14 split:px-16 split:py-20 lg:px-24",
        textura && "textura-geometrica relative",
        className,
      )}
    >
      <div className={cn("relative w-full max-w-half", innerClassName)}>{children}</div>
    </div>
  );
}

export function Kicker({
  children,
  tone = "bronze",
}: {
  children: React.ReactNode;
  tone?: "bronze" | "gold";
}) {
  return (
    <p
      className={cn(
        "text-[0.6875rem] font-semibold uppercase tracking-kicker",
        tone === "gold" ? "text-gold" : "text-bronze",
      )}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  as: Tag = "h2",
  children,
  tone = "brown",
  className,
}: {
  as?: "h1" | "h2";
  children: React.ReactNode;
  tone?: "brown" | "cream";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "text-balance font-poppins font-semibold uppercase tracking-[0.02em]",
        "text-[1.5rem] leading-[2.25rem]",
        tone === "cream" ? "text-cream" : "text-brown",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Prose({
  children,
  tone = "muted",
  className,
}: {
  children: React.ReactNode;
  tone?: "muted" | "cream";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-prose text-[1rem] leading-[1.7] sm:text-[0.875rem] sm:leading-[26px]",
        tone === "cream" ? "text-cream/75" : "text-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
