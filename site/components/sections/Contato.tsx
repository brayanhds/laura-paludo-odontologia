"use client";

import { useRef } from "react";
import { FormularioContato } from "@/components/ui/FormularioContato";
import { Kicker, SectionTitle, SplitSection } from "@/components/ui/Split";
import { clinica, contato } from "@/content/site";
import { useSectionReveal } from "@/lib/useSectionReveal";

export function Contato() {
  const scope = useRef<HTMLDivElement>(null);
  useSectionReveal(scope, "contato", { y: 18, duration: 0.65 });

  return (
    <SplitSection id="contato">
      {/* No slider a tela não rola, então esta seção precisa caber em 100svh
          começando abaixo do logo fixo (36px de margem + 56px de altura).
          O espaçamento encolhe por faixa de altura — ver "Contato compacto"
          em globals.css. */}
      <div className="textura-geometrica relative flex items-center justify-center px-8 pb-8 pt-24 sm:px-14 split:px-14 lg:px-20">
        <div ref={scope} data-reveal className="relative w-full max-w-half opacity-0">
          <div className="flex flex-col gap-3">
            <Kicker>{contato.kicker}</Kicker>
            <SectionTitle>{contato.titulo}</SectionTitle>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3.5 text-[1rem] sm:text-[0.8125rem]">
            <Info rotulo="Endereço" className="col-span-2">
              {clinica.endereco.linha1} · {clinica.endereco.linha2}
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

          <FormularioContato className="mt-7" />
        </div>
      </div>

      <div className="relative h-[52svh] w-full split:h-auto split:min-h-[100svh]">
        <iframe
          src={clinica.mapaUrl}
          title="Mapa com a localização da clínica"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      </div>
    </SplitSection>
  );
}

export function Info({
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
