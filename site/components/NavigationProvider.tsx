"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECTIONS, type SectionId } from "@/content/site";
import { scrollToSection } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const DURACAO = 1.2;
// O slider trava a página em 100svh. Além da largura, exige altura suficiente
// para a seção mais alta (Contato) caber: abaixo disso a página rola normal,
// como no mobile, em vez de cortar o conteúdo.
const CONSULTA_DESKTOP = "(min-width: 56.25rem) and (min-height: 37.5rem)";

type Nav = {
  /** "slider" no desktop (tela travada); "scroll" quando as metades empilham. */
  modo: "slider" | "scroll";
  ativa: SectionId;
  /** Seções que já foram exibidas — usado para animar só na primeira vez. */
  vistas: ReadonlySet<SectionId>;
  irPara: (id: SectionId) => void;
};

const NavContext = createContext<Nav>({
  modo: "scroll",
  ativa: "inicio",
  vistas: new Set(),
  irPara: () => {},
});

export const useNav = () => useContext(NavContext);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [modo, setModo] = useState<"slider" | "scroll">("scroll");
  // Índice e histórico andam juntos: assim a seção é marcada como vista na
  // mesma atualização em que passa a ser a ativa, sem efeito encadeado.
  const [{ indice, vistas }, setEstado] = useState<{
    indice: number;
    vistas: ReadonlySet<SectionId>;
  }>(() => ({ indice: 0, vistas: new Set<SectionId>(["inicio"]) }));

  const animando = useRef(false);
  const reduced = useReducedMotion();

  const ativa = SECTIONS[indice].id;

  const ativar = useCallback((alvo: number) => {
    setEstado((atual) => {
      if (atual.indice === alvo) return atual;
      const vistas = new Set(atual.vistas);
      vistas.add(SECTIONS[alvo].id);
      return { indice: alvo, vistas };
    });
  }, []);

  // Alterna entre slider e rolagem conforme a largura.
  useEffect(() => {
    const consulta = window.matchMedia(CONSULTA_DESKTOP);
    const aplicar = () => setModo(consulta.matches ? "slider" : "scroll");
    aplicar();
    consulta.addEventListener("change", aplicar);
    return () => consulta.removeEventListener("change", aplicar);
  }, []);

  /**
   * Posiciona as metades. A da esquerda sobe e a da direita desce a mesma
   * distância, como na referência: seções acima do slide ativo ficam com a
   * esquerda em -100% e a direita em +100%.
   */
  const posicionar = useCallback((alvo: number, animar: boolean) => {
    SECTIONS.forEach((secao, i) => {
      const el = document.getElementById(secao.id);
      if (!el) return;

      const [esquerda, direita] = Array.from(el.children) as HTMLElement[];
      const distancia = (i - alvo) * 100;
      const comum = animar
        ? { duration: DURACAO, ease: "power2.inOut", overwrite: "auto" as const }
        : { duration: 0 };

      if (esquerda) gsap.to(esquerda, { yPercent: distancia, ...comum });
      if (direita) gsap.to(direita, { yPercent: -distancia, ...comum });

      // `inert` em vez de `visibility: hidden`: bloqueia foco e clique das
      // seções fora de quadro sem impedir que imagens e o mapa carreguem.
      if (i === alvo) el.removeAttribute("inert");
      else el.setAttribute("inert", "");
    });
  }, []);

  const irParaIndice = useCallback(
    (alvo: number) => {
      const limitado = Math.max(0, Math.min(SECTIONS.length - 1, alvo));
      if (limitado === indice || animando.current) return;

      ativar(limitado);
      if (modo !== "slider") return;

      animando.current = true;
      posicionar(limitado, !reduced);
      window.setTimeout(
        () => {
          animando.current = false;
        },
        reduced ? 0 : DURACAO * 1000,
      );
    },
    [indice, modo, posicionar, reduced, ativar],
  );

  const irPara = useCallback(
    (id: SectionId) => {
      const alvo = SECTIONS.findIndex((s) => s.id === id);
      if (alvo < 0) return;
      if (modo === "slider") irParaIndice(alvo);
      else scrollToSection(id);
    },
    [modo, irParaIndice],
  );

  // Posiciona sem animar apenas ao ENTRAR no modo slider. Refazer isso a cada
  // troca de índice cortaria a animação que o irParaIndice acabou de começar.
  const modoAnterior = useRef<Nav["modo"] | null>(null);

  useEffect(() => {
    if (modo === "slider" && modoAnterior.current !== "slider") {
      posicionar(indice, false);
    }
    modoAnterior.current = modo;
  }, [modo, indice, posicionar]);

  // Modo slider: roda do mouse, toque e teclado trocam de seção.
  useEffect(() => {
    if (modo !== "slider") return;

    const onWheel = (event: WheelEvent) => {
      // Deixa passar a rolagem de elementos que têm barra própria.
      const alvo = event.target as HTMLElement | null;
      if (alvo?.closest("[data-rolavel]")) return;
      event.preventDefault();
      if (Math.abs(event.deltaY) < 8) return;
      irParaIndice(indice + (event.deltaY > 0 ? 1 : -1));
    };

    const onKey = (event: KeyboardEvent) => {
      const alvo = event.target as HTMLElement | null;
      if (alvo?.closest("input, textarea, [role='dialog']")) return;

      const mapa: Record<string, number> = {
        ArrowDown: indice + 1,
        PageDown: indice + 1,
        ArrowUp: indice - 1,
        PageUp: indice - 1,
        Home: 0,
        End: SECTIONS.length - 1,
      };
      if (!(event.key in mapa)) return;
      event.preventDefault();
      irParaIndice(mapa[event.key]);
    };

    let toqueY = 0;
    const onTouchStart = (event: TouchEvent) => {
      toqueY = event.touches[0].clientY;
    };
    const onTouchEnd = (event: TouchEvent) => {
      const delta = toqueY - event.changedTouches[0].clientY;
      if (Math.abs(delta) > 50) irParaIndice(indice + (delta > 0 ? 1 : -1));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [modo, indice, irParaIndice]);

  // Modo rolagem: limpa os transforms e volta a acompanhar pelo ScrollTrigger.
  useEffect(() => {
    if (modo !== "scroll") return;

    const gatilhos = SECTIONS.map((secao, i) => {
      const el = document.getElementById(secao.id);
      if (!el) return null;

      gsap.set(Array.from(el.children), { yPercent: 0, clearProps: "transform" });
      el.removeAttribute("inert");

      return ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (self.isActive) ativar(i);
        },
      });
    });

    return () => gatilhos.forEach((g) => g?.kill());
  }, [modo, ativar]);

  const valor = useMemo<Nav>(
    () => ({ modo, ativa, vistas, irPara }),
    [modo, ativa, vistas, irPara],
  );

  return <NavContext.Provider value={valor}>{children}</NavContext.Provider>;
}
