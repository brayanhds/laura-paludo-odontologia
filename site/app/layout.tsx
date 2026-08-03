import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import { metadados } from "@/content/site";
import { WhatsAppFlutuante } from "@/components/ui/WhatsAppFlutuante";

// Fonte de todo o texto do site: Light (300) no corpo, Medium (500) no menu,
// SemiBold (600) nos títulos e rótulos.
const poppins = Poppins({
  variable: "--poppins",
  subsets: ["latin"],
  weight: ["300", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(metadados.url),
  title: metadados.title,
  description: metadados.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: metadados.url,
    siteName: "Laura Paludo Odontologia",
    title: metadados.title,
    description: metadados.description,
  },
  icons: { icon: "/favicon.ico" },
  /**
   * O site ainda é uma demonstração: traz a marca, a foto e o nome dos
   * profissionais da clínica, mas não foi aprovado por ela. Fica fora dos
   * buscadores até isso acontecer — remover as duas linhas abaixo (e o
   * `app/robots.ts`) no dia da publicação de verdade.
   */
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <WhatsAppFlutuante />
      </body>
    </html>
  );
}
