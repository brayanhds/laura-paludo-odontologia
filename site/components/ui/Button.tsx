import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: "solid" | "light";
  className?: string;
};

const VARIANTS = {
  solid: "bg-brown text-cream hover:bg-dark",
  light: "bg-cream text-brown hover:bg-white",
} as const;

/**
 * Botão cápsula. A seta só aparece no hover, e o rótulo recua 5px para abrir
 * espaço — todo o efeito é CSS, sem GSAP.
 */
export function Button({
  children,
  href,
  type = "button",
  variant = "solid",
  className,
}: Props) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-1 rounded-capsule px-9 py-4",
    "text-xs font-semibold uppercase tracking-kicker",
    "transition-colors duration-[280ms] ease-editorial",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze",
    VARIANTS[variant],
    className,
  );

  const inner = (
    <>
      <span className="transition-transform duration-[280ms] ease-editorial group-hover:-translate-x-[5px]">
        {children}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn(
          "size-4 -translate-x-2 opacity-0",
          "transition-[opacity,transform] duration-[280ms] ease-editorial",
          "group-hover:translate-x-0 group-hover:opacity-100",
        )}
      >
        <path
          d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} className={classes}>
      {inner}
    </button>
  );
}
