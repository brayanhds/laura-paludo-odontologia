import type Lenis from "lenis";

/**
 * Instância única do Lenis. O SmoothScroll registra ao montar; menu e navegação
 * lateral consultam daqui para pausar a rolagem e para navegar entre seções.
 */
let instance: Lenis | null = null;

export const setLenis = (value: Lenis | null) => {
  instance = value;
};

export const getLenis = () => instance;

/** Pausa/retoma a rolagem — usado pelo overlay do menu. */
export const pauseScroll = () => instance?.stop();
export const resumeScroll = () => instance?.start();

/** Leva até a seção; cai no scroll nativo quando o Lenis está desativado. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  if (instance) {
    instance.scrollTo(target);
    return;
  }
  target.scrollIntoView({ behavior: "auto", block: "start" });
}
