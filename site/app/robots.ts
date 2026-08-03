import type { MetadataRoute } from "next";

/**
 * Bloqueio total enquanto o site é demonstração. A meta tag `robots` do
 * layout já cobre os buscadores que respeitam HTML; isso aqui pega os que
 * leem só o /robots.txt.
 *
 * Ao publicar de verdade, apagar este arquivo e a chave `robots` de
 * `app/layout.tsx`.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
