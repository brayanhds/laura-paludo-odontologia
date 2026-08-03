"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { cn } from "@/lib/cn";
import { contato } from "@/content/site";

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

/**
 * Usado na seção Contato da home e na página /contato. `linhasMensagem` existe
 * porque na home tudo precisa caber em 100svh; na página sobra espaço.
 */
export function FormularioContato({
  linhasMensagem = 2,
  className,
}: {
  linhasMensagem?: number;
  className?: string;
}) {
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
    <form onSubmit={onSubmit} noValidate className={cn("flex flex-col gap-3", className)}>
      <h3 className="text-[0.6875rem] font-semibold uppercase tracking-kicker text-brown">
        {contato.formulario.titulo}
      </h3>

      {/* Coluna única no celular: lado a lado, cada campo ficava com 142px. */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field id="nome" label="Nome" autoComplete="name" value={campos.nome} onChange={set("nome")} erro={erros.nome} />
        <Field id="email" label="E-mail" type="email" autoComplete="email" value={campos.email} onChange={set("email")} erro={erros.email} />
      </div>

      <Field id="telefone" label="Telefone" type="tel" autoComplete="tel" value={campos.telefone} onChange={set("telefone")} erro={erros.telefone} />
      <Field id="mensagem" label="Mensagem" multiline rows={linhasMensagem} value={campos.mensagem} onChange={set("mensagem")} erro={erros.mensagem} />

      <div className="mt-1 flex flex-wrap items-center gap-4">
        <Button type="submit">{contato.formulario.envio}</Button>
        {enviado && (
          <p role="status" className="text-[1rem] sm:text-[0.8125rem] text-bronze">
            Mensagem validada. O envio será ligado ao servidor em breve.
          </p>
        )}
      </div>
    </form>
  );
}
