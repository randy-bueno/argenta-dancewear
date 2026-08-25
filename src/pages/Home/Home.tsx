import React from "react";
import { useLenisGSAP } from "../../hooks/useLenisGSAP";
import { Hero } from "../../components/Hero";

export const Home = () => {
  useLenisGSAP();

  return (
    <React.Fragment>
      <Hero
        image="https://dnqbinxknzxifcrzvscy.supabase.co/storage/v1/object/public/argenta/home/image/hero-test.jpg"
        title="Made to Move"
        subtitle="Designed for wherever life takes you."
        label="Discover Argenta"
        to="/discover-argenta"
      />
    </React.Fragment>
  );
};
