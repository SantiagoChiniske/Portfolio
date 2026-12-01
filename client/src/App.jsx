import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Analytics } from "@vercel/analytics/react";

import Header from "./components/header/header";
import Hero from "./components/hero/hero";
import About from "./components/about/about";
import Tecnologias from "./components/tecnologias/tecnologias";
import Experiencia from "./components/experiencia/experiencia";
import Projetos from "./components/projetos/projetos";
import Contato from "./components/contato/contato";
import Footer from "./components/footer/footer";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzirMovimento) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    });

    return () => ctx.revert(); // evita animações duplicadas (StrictMode/HMR)
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Tecnologias />
        <Experiencia />
        <Projetos />
        <Contato />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}

export default App;
