import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CorpoPagina, HeroPagina } from "@/components/paginas/HeroPagina";
import { equipe } from "@/content/paginas";

export const metadata: Metadata = {
  title: equipe.metadados.title,
  description: equipe.metadados.description,
};

export default function Equipe() {
  return (
    <>
      <HeroPagina
        titulo={equipe.cabecalho.titulo}
        texto={equipe.cabecalho.texto}
        fundo={{ src: "/imagens/fundo-equipe.jpg" }}
      />

      <CorpoPagina>
        {/* Blocos de texto e foto alternando o lado, como na referência. */}
        <div className="flex flex-col gap-24">
          {equipe.blocos.map((bloco, i) => (
            <section
              key={bloco.titulo}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="flex flex-col gap-5">
                <h2 className="font-poppins text-[1.5rem] font-semibold uppercase leading-[2.25rem] tracking-[0.02em] text-brown">
                  {bloco.titulo}
                </h2>

                {bloco.paragrafos.map((paragrafo) => (
                  <p key={paragrafo} className="text-[1rem] leading-[1.7] sm:text-[0.875rem] sm:leading-[26px] text-muted">
                    {paragrafo}
                  </p>
                ))}

                {"cta" in bloco && bloco.cta && (
                  <div className="mt-2">
                    <Button href={bloco.cta.href}>{bloco.cta.label}</Button>
                  </div>
                )}
              </div>

              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={bloco.imagem.src}
                  alt={bloco.imagem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  style={{ objectFit: "cover", objectPosition: bloco.imagem.objectPosition }}
                />
              </div>
            </section>
          ))}
        </div>

        <section className="mt-24 border-t border-line pt-16">
          <h2 className="text-center font-poppins text-[1.5rem] font-semibold uppercase leading-[2.25rem] tracking-[0.02em] text-brown">
            {equipe.lista.titulo}
          </h2>

          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {equipe.lista.pessoas.map((pessoa) => (
              <li key={pessoa.nome} className="flex flex-col">
                <Retrato pessoa={pessoa} />

                <p className="mt-5 font-poppins text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-brown">
                  {pessoa.nome}
                </p>
                <p className="mt-1 text-[1rem] sm:text-[0.8125rem] leading-[1.6] text-muted">
                  {pessoa.funcao}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </CorpoPagina>
    </>
  );
}

/** "Dra. Laura Paludo" → "LP". Descarta abreviações como "Dra.". */
function iniciais(nome: string) {
  const palavras = nome.split(" ").filter((p) => !p.endsWith("."));
  return `${palavras[0]?.[0] ?? ""}${palavras.length > 1 ? palavras[palavras.length - 1][0] : ""}`;
}

function Retrato({ pessoa }: { pessoa: (typeof equipe.lista.pessoas)[number] }) {
  if (!pessoa.foto) {
    return (
      <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 border border-dashed border-line bg-soft">
        <span className="font-poppins text-[1.75rem] font-semibold tracking-[0.06em] text-bronze">
          {iniciais(pessoa.nome)}
        </span>
        <span className="text-[0.625rem] font-semibold uppercase tracking-kicker text-muted">
          Foto em breve
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[3/4] w-full">
      <Image
        src={pessoa.foto}
        alt={`Retrato de ${pessoa.nome}`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        loading="lazy"
        style={{ objectFit: "cover", objectPosition: "center top" }}
      />
    </div>
  );
}
