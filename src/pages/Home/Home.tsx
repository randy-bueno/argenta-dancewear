import React from "react";
import { useLenisGSAP } from "../../hooks/useLenisGSAP";
import { Hero } from "../../components/Hero";
import { StickyCard } from "./components/StickyCard";
import { cards } from "../../helpers/Const";



export const Home = () => {
  useLenisGSAP();


  return (
    <React.Fragment>
      <Hero
        image="https://dnqbinxknzxifcrzvscy.supabase.co/storage/v1/object/public/argenta/home/image/hero.png"
        title="Made to Move"
        subtitle="Designed for wherever life takes you."
        label="Discover Argenta"
        to="/discover-argenta"
      />


      <StickyCard cards={cards}  />

     
    </React.Fragment>
  );
};
