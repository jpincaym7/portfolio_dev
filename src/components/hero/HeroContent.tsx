"use client";

import React from "react";
import Image from "next/image";
import { useTranslationSafe } from '@/hooks/useTranslationSafe';
import { ColourfulText } from "@/components/text/colorful";
import AboutSection from "./AboutSection";

const HeroContent = () => {
  const { t } = useTranslationSafe();
  
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="px-4 sm:px-6 md:px-0">
      <span className="block mb-3 sm:mb-4 text-xs sm:text-sm md:text-sm text-indigo-500 font-medium tracking-wide">
        {t('hero.role')}
      </span>
      <h3 className="text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight sm:leading-tight">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-wrap">
          <span>{t('hero.greeting')}</span>
          <ColourfulText text="David"/>
          <Image 
            src="https://i.ibb.co/p6sV3PCn/E48jrx-LXEAEn-H7-U.png" 
            alt="Waving hand" 
            width={40} 
            height={40} 
            className="text-3xl sm:text-4xl md:text-4xl animate-bounce w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
          />
        </div>
      </h3>
      <AboutSection />
      <button 
        onClick={scrollToProjects}
        className="bg-indigo-500 text-white font-medium py-3 px-6 sm:py-2 sm:px-4 rounded-lg transition-all hover:bg-indigo-600 active:scale-95 mt-6 w-full sm:w-auto text-sm sm:text-base"
      >
        {t('hero.viewProjects')}
      </button>
    </div>
  );
};

export default HeroContent;
