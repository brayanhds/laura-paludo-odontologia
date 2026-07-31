import { NavigationProvider } from "@/components/NavigationProvider";
import { Palco } from "@/components/Palco";
import { Header } from "@/components/Header";
import { SideNav } from "@/components/SideNav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Vantagens } from "@/components/sections/Vantagens";
import { EspacoKids } from "@/components/sections/EspacoKids";
import { Missao } from "@/components/sections/Missao";
import { Diferenciais } from "@/components/sections/Diferenciais";
import { Resultados } from "@/components/sections/Resultados";
import { Depoimentos } from "@/components/sections/Depoimentos";
import { Contato } from "@/components/sections/Contato";

export default function Home() {
  return (
    <NavigationProvider>
      <SmoothScroll />
      <Header />
      <SideNav />

      <Palco>
        <Hero />
        <Vantagens />
        <EspacoKids />
        <Missao />
        <Diferenciais />
        <Resultados />
        <Depoimentos />
        <Contato />
      </Palco>
    </NavigationProvider>
  );
}
