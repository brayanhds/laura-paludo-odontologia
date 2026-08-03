import type { Metadata } from "next";
import { FormularioContato } from "@/components/ui/FormularioContato";
import { CorpoPagina, HeroPagina } from "@/components/paginas/HeroPagina";
import { paginaContato } from "@/content/paginas";
import { clinica } from "@/content/site";

export const metadata: Metadata = {
  title: paginaContato.metadados.title,
  description: paginaContato.metadados.description,
};

export default function Contato() {
  return (
    <>
      <HeroPagina
        titulo={paginaContato.cabecalho.titulo}
        texto={paginaContato.cabecalho.texto}
        fundo={{ src: "/imagens/fundo-contato.jpg" }}
      />

      <CorpoPagina>
        {/* Dados e formulário de um lado, mapa do outro — como na referência. */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-poppins text-[1.5rem] font-semibold uppercase leading-[2.25rem] tracking-[0.02em] text-brown">
              {paginaContato.titulo}
            </h2>

            <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 text-[1rem] sm:text-[0.8125rem]">
              <Info rotulo="Endereço" className="col-span-2">
                {clinica.endereco.linha1}
                <br />
                {clinica.endereco.linha2}
              </Info>

              <Info rotulo="WhatsApp">
                <a
                  href={clinica.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors duration-[250ms] hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze sm:min-h-0"
                >
                  {clinica.whatsapp}
                </a>
              </Info>

              <Info rotulo="Telefone">{clinica.telefone}</Info>
              <Info rotulo="Horário">{clinica.horario}</Info>
              <Info rotulo="E-mail">{clinica.email}</Info>
            </dl>

            <FormularioContato linhasMensagem={5} className="mt-10" />
          </div>

          <div className="relative min-h-[26rem] w-full lg:min-h-full">
            <iframe
              src={clinica.mapaUrl}
              title="Mapa com a localização da clínica"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </CorpoPagina>
    </>
  );
}

function Info({
  rotulo,
  children,
  className,
}: {
  rotulo: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-[0.625rem] font-semibold uppercase tracking-kicker text-muted">
        {rotulo}
      </dt>
      <dd className="mt-0.5 leading-[1.5] text-brown">{children}</dd>
    </div>
  );
}
