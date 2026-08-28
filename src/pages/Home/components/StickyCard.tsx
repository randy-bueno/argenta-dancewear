import { Box, CardMedia, Typography } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type cardData = {
  id: number;
  image: string;
  alt: string;
};

type StickyCardProps = {
  cards: cardData[];
};

export const StickyCard = ({ cards }: StickyCardProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const cardElements = cardRefs.current.filter(
      (card): card is HTMLDivElement => card !== null,
    );

    if (cardElements.length === 0) return;

    const ctx = gsap.context(() => {
      // Estado inicial
      gsap.set(cardElements, {
        yPercent: 100,
        scale: 1,
        opacity: 1,
      });

      // La primera card ya esta visible
      gsap.set(cardElements[0], {
        yPercent: 0,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${window.innerHeight * (cardElements.length - 1)}`,
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
          invalidateOnRefresh: true,
        },
      });

      for (let index = 0; index < cardElements.length - 1; index++) {
        const currentCard = cardElements[index];
        const nextCard = cardElements[index + 1];

        timeline.to(
          currentCard,
          {
            scale: 0.9,
            ease: "none",
            duration: 1,
            opacity: 0.8,
          },
          index,
        );

        timeline.to(
          nextCard,
          {
            yPercent: 0,
            ease: "none",
            duration: 1,
            opacity: 1,
          },
          index,
        );
      }
    }, container);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [cards]);

  return (
    <Box
      ref={containerRef}
      component="section"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        width: "100%",
        height: "100svh",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100svh",
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {cards.map((item, index) => (
          <Box
            key={item.id}
            ref={(element: HTMLDivElement | null) => {
              cardRefs.current[index] = element;
            }}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems:"center",
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              overflow: "hidden",
              transformOrigin: "center center",
              willChange: "transform",
              zIndex: index + 1,
            }}
          >
            <CardMedia
              component="img"
              src={item.image}
              alt={item.alt}
              sx={{ width: "100%", maxWidth: {lg: "90%" }, height: "90svh", borderRadius: 8 }}
            />
          </Box>
        ))}
      </Box>
      <Box sx={{ width: "90%",  height: "90svh", marginInline: 3}}>
       
       <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%", bgcolor: "#1111"}}>

         <Typography sx={{fontSize: 40, fontWeight: 700}}>Test Animations</Typography>
       </Box>
      </Box>
    </Box>
  );
};
