import { cn } from "@/lib/cn";

const CAMINHOS = {
  anterior: "M20 12H5m0 0 5.5-5.5M5 12l5.5 5.5",
  proximo: "M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5",
} as const;

const TONS = {
  claro: "border-line text-brown hover:border-bronze hover:text-bronze",
  sobreposto:
    "border-transparent bg-cream/90 text-brown backdrop-blur-sm hover:bg-cream hover:text-bronze",
} as const;

export function CarouselArrow({
  direcao,
  rotulo,
  onClick,
  disabled = false,
  tom = "claro",
}: {
  direcao: keyof typeof CAMINHOS;
  rotulo: string;
  onClick: () => void;
  disabled?: boolean;
  tom?: keyof typeof TONS;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={rotulo}
      className={cn(
        // 44px no celular: mínimo confortável para o dedo. Volta a 40 no
        // desktop, onde o cursor é preciso.
        "grid size-11 place-items-center rounded-full border sm:size-10",
        "transition-colors duration-[250ms] ease-editorial",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
        "disabled:pointer-events-none disabled:opacity-35",
        TONS[tom],
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
        <path
          d={CAMINHOS[direcao]}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
