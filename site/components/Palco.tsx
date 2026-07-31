"use client";

import { useNav } from "@/components/NavigationProvider";

/** Marca o container quando o slider está ativo; o CSS faz o resto. */
export function Palco({ children }: { children: React.ReactNode }) {
  const { modo } = useNav();
  return <main data-slider={modo === "slider" ? "ativo" : undefined}>{children}</main>;
}
