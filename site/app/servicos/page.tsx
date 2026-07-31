import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/Header";
import { BlocoServico } from "@/components/servicos/BlocoServico";
import { blocos, cabecalho, metadados, rodape } from "@/content/servicos";

export const metadata: Metadata = {
  title: metadados.title,
  description: metadados.description,
};

/**
 * Página de rolagem normal — sem o slider vertical da home, que trava a tela
 * em 100svh e não comporta texto longo.
 */
export default function Servicos() {
  return (
    <>
      {/* Header e hero dividem uma tela cheia: o hero recebe a sobra via
          `flex-1`, então o primeiro bloco de serviço nunca aparece na entrada,
          seja qual for a altura da janela. */}
      <div className="flex min-h-svh flex-col">
        {/* Mesmo header da home, em modo `paraHome`: o menu navega por URL. Sem
            `fixo` porque aqui a página rola — igual à referência. */}
        <Header paraHome fixo={false} />

        <div className="mx-auto flex w-full max-w-[72rem] flex-1 flex-col items-center justify-center gap-6 px-8 py-12 text-center sm:px-14 lg:px-20">
          <h1 className="text-balance font-poppins text-[clamp(2.5rem,6vw,4.5rem)] font-semibold uppercase leading-[1.05] tracking-[0.01em] text-brown">
            {cabecalho.titulo}
          </h1>
          <p className="max-w-[48rem] font-display text-[clamp(1.25rem,1.7vw,1.625rem)] italic leading-[1.55] text-muted">
            {cabecalho.texto}
          </p>
        </div>
      </div>

      <main>
        <div className="mx-auto max-w-[72rem] px-8 pb-24 pt-8 sm:px-14 lg:px-20">
          <div className="flex flex-col gap-24">
            {blocos.map((bloco, i) => (
              <BlocoServico key={bloco.id} bloco={bloco} espelhado={i % 2 === 1} />
            ))}
          </div>

          <div className="mt-24 flex flex-col items-center gap-5 border-t border-line pt-16 text-center">
            <h2 className="font-poppins text-[1.5rem] font-semibold uppercase leading-[2.25rem] tracking-[0.02em] text-brown">
              {rodape.titulo}
            </h2>
            <p className="max-w-prose text-[0.875rem] leading-[26px] text-muted">
              {rodape.texto}
            </p>
            <div className="mt-2">
              <Button href={rodape.cta.href}>{rodape.cta.label}</Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
