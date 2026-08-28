import { useEffect, useRef } from "react";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useLenisGSAP = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    const onScroll = () => {
      ScrollTrigger.update();
    };

    const raf = (time: number) => {
      // gsap.ticker entrega segundos.
      // Lenis espera milisegundos.
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", onScroll);

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(raf);

      lenis.off("scroll", onScroll);
      lenis.destroy();

      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
};