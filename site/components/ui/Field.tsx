import { cn } from "@/lib/cn";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  erro?: string;
  type?: "text" | "email" | "tel";
  multiline?: boolean;
  rows?: number;
  className?: string;
  /** Deixa o navegador preencher sozinho — no celular economiza digitação. */
  autoComplete?: string;
};

/** `type` já define o teclado; `inputMode` reforça onde o Android ignora. */
const TECLADO = { tel: "tel", email: "email", text: undefined } as const;

export function Field({
  id,
  label,
  value,
  onChange,
  erro,
  type = "text",
  multiline = false,
  rows = 3,
  className,
  autoComplete,
}: Props) {
  const controle = cn(
    // 16px no celular: abaixo disso o iOS dá zoom ao focar e desalinha a
    // página. Volta a 14px no desktop, onde não existe esse comportamento.
    "w-full border bg-transparent px-3.5 py-2.5 text-[1rem] text-brown sm:text-[0.875rem]",
    // Altura mínima de toque; no desktop o padding já resolvia.
    "min-h-11 sm:min-h-0",
    "placeholder:text-muted/60",
    "transition-colors duration-[250ms] ease-editorial",
    "focus:border-bronze focus:outline-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
    erro ? "border-bronze" : "border-line",
  );

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label
        htmlFor={id}
        className="text-[0.625rem] font-semibold uppercase tracking-kicker text-muted"
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className={cn(controle, "resize-y")}
        />
      ) : (
        <input
          id={id}
          type={type}
          inputMode={TECLADO[type]}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className={controle}
        />
      )}

      {erro && (
        <p
          id={`${id}-erro`}
          role="alert"
          className="text-[0.875rem] text-bronze sm:text-[0.75rem]"
        >
          {erro}
        </p>
      )}
    </div>
  );
}
