"use client";

import { cn } from "@/lib/cn";
import { SECTIONS } from "@/content/site";
import { useNav } from "@/components/NavigationProvider";

/** Indicadores verticais fixos à direita. Ocultos quando as metades empilham. */
export function SideNav() {
  const { ativa, irPara } = useNav();

  return (
    <nav
      aria-label="Seções da página"
      className="fixed right-7 top-1/2 z-[var(--z-sidenav)] hidden -translate-y-1/2 split:block"
    >
      <ul className="flex flex-col gap-4">
        {SECTIONS.map((secao) => {
          const atual = ativa === secao.id;

          return (
            <li key={secao.id}>
              <button
                type="button"
                onClick={() => irPara(secao.id)}
                aria-label={secao.label}
                aria-current={atual ? "true" : undefined}
                className={cn(
                  "block size-2.5 rounded-full border transition-colors duration-[300ms] ease-editorial",
                  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze",
                  atual
                    ? "border-bronze bg-bronze"
                    : "border-brown/40 bg-transparent hover:border-bronze hover:bg-bronze/30",
                )}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
