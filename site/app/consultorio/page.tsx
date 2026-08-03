import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CorpoPagina, HeroPagina } from "@/components/paginas/HeroPagina";
import { consultorio } from "@/content/paginas";

export const metadata: Metadata = {
  title: consultorio.metadados.title,
  description: consultorio.metadados.description,
};

export default function Consultorio() {
  return (
    <>
      <HeroPagina
        titulo={consultorio.cabecalho.titulo}
        texto={consultorio.cabecalho.texto}
        fundo={{ src: "/imagens/fundo-consultorio.jpg" }}
      />

      {/* Grade de ponta a ponta, fora do container de texto. Sempre quatro por
          fileira: o ladrilho acompanha a largura da janela e para de crescer em
          500px, que é o tamanho cheio. Em tela estreita cai para duas colunas,
          senão a foto ficaria pequena demais para se enxergar. */}
      <ul className="mx-auto mt-16 grid max-w-[2048px] grid-cols-2 gap-4 px-8 sm:px-14 lg:mt-24 lg:grid-cols-4 lg:px-20">
        {consultorio.fotos.map((foto, i) => (
          <li key={foto.src} className="relative aspect-square w-full">
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="(max-width: 1024px) 50vw, min(500px, 25vw)"
              // As quatro primeiras aparecem na entrada da grade.
              {...(i < 4 ? { preload: true } : { loading: "lazy" as const })}
              style={{ objectFit: "cover" }}
            />
          </li>
        ))}
      </ul>

      <CorpoPagina>
        <div className="flex flex-col items-center gap-5 border-t border-line pt-16 text-center">
          <h2 className="font-poppins text-[1.5rem] font-semibold uppercase leading-[2.25rem] tracking-[0.02em] text-brown">
            {consultorio.rodape.titulo}
          </h2>
          <p className="max-w-prose text-[1rem] leading-[1.7] sm:text-[0.875rem] sm:leading-[26px] text-muted">
            {consultorio.rodape.texto}
          </p>
          <div className="mt-2">
            <Button href={consultorio.rodape.cta.href}>
              {consultorio.rodape.cta.label}
            </Button>
          </div>
        </div>
      </CorpoPagina>
    </>
  );
}
