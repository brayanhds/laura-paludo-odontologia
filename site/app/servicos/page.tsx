import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { CorpoPagina, HeroPagina } from "@/components/paginas/HeroPagina";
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
      <HeroPagina
        titulo={cabecalho.titulo}
        texto={cabecalho.texto}
        // Recorte medido: a diagonal da foto cruzava o texto. No desktop a
        // sobra é vertical (Y manda), no celular é horizontal (X manda) —
        // por isso os dois eixos vão no extremo.
        fundo={{ src: "/imagens/fundo-servicos.jpg", posicao: "100% 0%" }}
      />

      <CorpoPagina>
        <div className="flex flex-col gap-24">
          {blocos.map((bloco, i) => (
            <BlocoServico key={bloco.id} bloco={bloco} espelhado={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-24 flex flex-col items-center gap-5 border-t border-line pt-16 text-center">
          <h2 className="font-poppins text-[1.5rem] font-semibold uppercase leading-[2.25rem] tracking-[0.02em] text-brown">
            {rodape.titulo}
          </h2>
          <p className="max-w-prose text-[1rem] leading-[1.7] sm:text-[0.875rem] sm:leading-[26px] text-muted">
            {rodape.texto}
          </p>
          <div className="mt-2">
            <Button href={rodape.cta.href}>{rodape.cta.label}</Button>
          </div>
        </div>
      </CorpoPagina>
    </>
  );
}
