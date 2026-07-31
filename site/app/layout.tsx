import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { metadados } from "@/content/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Títulos de seção. Peso único: só o 700 é usado.
const montserrat = Montserrat({
  variable: "--montserrat",
  subsets: ["latin"],
  weight: ["700"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
