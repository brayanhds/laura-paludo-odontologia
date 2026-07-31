"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Kicker, SectionTitle, SplitSection } from "@/components/ui/Split";
import { clinica, contato } from "@/content/site";
import { useSectionReveal } from "@/lib/useSectionReveal";

type Campos = { nome: string; email: string; telefone: string; mensagem: string };

const VAZIO: Campos = { nome: "", email: "", telefone: "", mensagem: "" };

function validar({ nome, email, telefone, mensagem }: Campos) {
  const erros: Partial<Campos> = {};
  if (!nome.trim()) erros.nome = "Informe o seu nome.";
  if (!email.trim()) erros.email = "Informe o seu e-mail.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) erros.email = "E-mail inválido.";
  if (telefone.trim() && telefone.replace(/\D/g, "").length < 10)
    erros.telefone = "Telefone incompleto.";
  if (!mensagem.trim()) erros.mensagem = "Escreva a sua mensagem.";
  return erros;
}

export function Contato() {
  const scope = useRef<HTMLDivElement>(null);
  useSectionReveal(scope, "contato", { y: 18, duration: 0.65 });

  const [campos, setCampos] = useState<Campos>(VAZIO);
  const [erros, setErros] = useState<Partial<Campos>>({});
  const [enviado, setEnviado] = useState(false);

  const set = (chave: keyof Campos) => (valor: string) => {
    setCampos((atual) => ({ ...atual, [chave]: valor }));
    setErros((atual) => ({ ...atual, [chave]: undefined }));
  };

  // Sem backend nesta etapa: a validação roda e o envio fica preparado para
  // ser ligado a um endpoint depois.
  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const encontrados = validar(campos);
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    setEnviado(true);
  };

  return (
    <SplitSection id="contato">
      {/* Bloco compacto de propósito: no slider a tela não rola, então tudo
          precisa caber em 100svh — inclusive em notebook de 768px. */}
      {/* pt maior que o resto: o logo flutua fixo no topo (36px de margem +
          56px de altura) e encavalava no kicker desta seção. */}
      <div className="textura-geometrica relative flex items-center px-8 pb-8 pt-24 sm:px-14 split:px-14 lg:px-20">
        <div ref={scope} data-reveal className="relative w-full max-w-half opacity-0">
          <div className="flex flex-col gap-3">
            <Kicker>{contato.kicker}</Kicker>
            <SectionTitle>{contato.titulo}</SectionTitle>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3.5 text-[0.8125rem]">
            <Info rotulo="Endereço" className="col-span-2">
              {clinica.endereco.linha1} · {clinica.endereco.linha2}
            </Info>

            <Info rotulo="WhatsApp">
              <a
                href={clinica.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-[250ms] hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                {clinica.whatsapp}
              </a>
            </Info>

            <Info rotulo="Telefone">{clinica.telefone}</Info>
            <Info rotulo="Horário">{clinica.horario}</Info>
            <Info rotulo="E-mail">{clinica.email}</Info>
          </dl>

          <form onSubmit={onSubmit} noValidate className="mt-7 flex flex-col gap-3">
            <h3 className="text-[0.6875rem] font-semibold uppercase tracking-kicker text-brown">
              {contato.formulario.titulo}
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <Field id="nome" label="Nome" value={campos.nome} onChange={set("nome")} erro={erros.nome} />
              <Field id="email" label="E-mail" type="email" value={campos.email} onChange={set("email")} erro={erros.email} />
            </div>

            <Field id="telefone" label="Telefone" type="tel" value={campos.telefone} onChange={set("telefone")} erro={erros.telefone} />
            <Field id="mensagem" label="Mensagem" multiline rows={2} value={campos.mensagem} onChange={set("mensagem")} erro={erros.mensagem} />

            <div className="mt-1 flex flex-wrap items-center gap-4">
              <Button type="submit">{contato.formulario.envio}</Button>
              {enviado && (
                <p role="status" className="text-[0.8125rem] text-bronze">
                  Mensagem validada. O envio será ligado ao servidor em breve.
                </p>
              )}
            </div>
          </form>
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
