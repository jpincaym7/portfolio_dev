import React from "react";
import HeroContent from "./HeroContent";
import ShuffleGrid from "./ShuffleGrid";

const ShuffleHero = () => {
  return (
    <section className="w-full px-8 py-12 grid grid-cols-1 md:grid-cols-2 items-center gap-8 max-w-6xl mx-auto">
      <HeroContent />
      <ShuffleGrid />
    </section>
  );
};

export default ShuffleHero;
