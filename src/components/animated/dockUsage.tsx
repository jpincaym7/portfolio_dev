"use client";

import React from "react";
import Image from "next/image";
import { useTranslationSafe } from '@/hooks/useTranslationSafe';

import { Dock, DockIcon } from "@/components/magicui/dock";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";

// Componente Tooltip
const Tooltip = ({ children, text }: { children: React.ReactNode; text: string }) => {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black/90 text-white text-xs md:text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden md:block shadow-xl border border-white/10">
        {text}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90"></div>
      </div>
    </div>
  );
};

// Componente Separador
const DockSeparator = () => {
  return (
    <div className="flex items-center justify-center mx-1">
      <div className="w-[2px] h-6 bg-gradient-to-b from-gray-300/60 via-gray-400/80 to-gray-300/60 dark:from-gray-600/60 dark:via-gray-500/80 dark:to-gray-600/60 rounded-full shadow-sm" />
    </div>
  );
};

export function DockDemo() {
  const { t } = useTranslationSafe();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: "smooth",
        block: "start"
      });
    }
  };

  return (
    <div className="fixed bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 z-50 px-4 md:px-0">
      <Dock 
        iconMagnification={60} 
        iconDistance={100}
        className="bg-white/30 dark:bg-black/30 backdrop-blur-2xl border-2 border-white/30 dark:border-white/20 rounded-3xl p-3 md:p-4 shadow-2xl shadow-black/10 dark:shadow-black/30 ring-1 ring-white/20 dark:ring-white/10"
      >
        <Tooltip text={t('navigation.home')}>
          <DockIcon 
            className="bg-white/50 dark:bg-black/50 shadow-lg backdrop-blur-lg hover:scale-105 md:hover:scale-110 transition-all duration-300 ease-out cursor-pointer rounded-2xl border-2 border-white/40 dark:border-white/20 hover:border-white/60 dark:hover:border-white/30 ring-1 ring-white/20 dark:ring-white/10"
            onClick={() => scrollToSection("hero")}
          >
            <Image 
              src="https://i.ibb.co/PG41WBCg/home.png" 
              alt="Home" 
              width={48} 
              height={48} 
              className="w-5 h-5 md:w-6 md:h-6 object-contain hover:scale-110 transition-all duration-300 ease-out filter drop-shadow-sm"
              style={{ imageRendering: 'auto' }}
              priority
            />
          </DockIcon>
        </Tooltip>
        <Tooltip text={t('navigation.technologies')}>
          <DockIcon 
            className="bg-white/50 dark:bg-black/50 shadow-lg backdrop-blur-lg hover:scale-105 md:hover:scale-110 transition-all duration-300 ease-out cursor-pointer rounded-2xl border-2 border-white/40 dark:border-white/20 hover:border-white/60 dark:hover:border-white/30 ring-1 ring-white/20 dark:ring-white/10"
            onClick={() => scrollToSection("tech")}
          >
            <Image 
              src="https://i.ibb.co/Xf7XF1cq/programacion.png" 
              alt="Tech" 
              width={48} 
              height={48} 
              className="w-5 h-5 md:w-6 md:h-6 object-contain hover:scale-110 transition-all duration-300 ease-out filter drop-shadow-sm"
              style={{ imageRendering: 'auto' }}
              priority
            />
          </DockIcon>
        </Tooltip>
        <Tooltip text={t('navigation.projects')}>
          <DockIcon 
            className="bg-white/50 dark:bg-black/50 shadow-lg backdrop-blur-lg hover:scale-105 md:hover:scale-110 transition-all duration-300 ease-out cursor-pointer rounded-2xl border-2 border-white/40 dark:border-white/20 hover:border-white/60 dark:hover:border-white/30 ring-1 ring-white/20 dark:ring-white/10"
            onClick={() => scrollToSection("projects")}
          >
            <Image 
              src="https://i.ibb.co/SwSkSzhH/proyecto.png" 
              alt="Projects" 
              width={48} 
              height={48} 
              className="w-5 h-5 md:w-6 md:h-6 object-contain hover:scale-110 transition-all duration-300 ease-out filter drop-shadow-sm"
              style={{ imageRendering: 'auto' }}
              priority
            />
          </DockIcon>
        </Tooltip>
        <Tooltip text={t('navigation.contact')}>
          <DockIcon 
            className="bg-white/50 dark:bg-black/50 shadow-lg backdrop-blur-lg hover:scale-105 md:hover:scale-110 transition-all duration-300 ease-out cursor-pointer rounded-2xl border-2 border-white/40 dark:border-white/20 hover:border-white/60 dark:hover:border-white/30 ring-1 ring-white/20 dark:ring-white/10"
            onClick={() => scrollToSection("contact")}
          >
            <Image 
              src="https://i.ibb.co/Qvm2PwV5/contact.jpg" 
              alt="Contact" 
              width={48} 
              height={48} 
              className="w-5 h-5 md:w-6 md:h-6 object-contain hover:scale-110 transition-all duration-300 ease-out filter drop-shadow-sm"
              style={{ imageRendering: 'auto' }}
              priority
            />
          </DockIcon>
        </Tooltip>
        
        {/* Separador */}
        <DockSeparator />
        
        {/* Theme Toggler */}
        <Tooltip text={t('navigation.changeTheme')}>
          <DockIcon 
            className="bg-white/50 dark:bg-black/50 shadow-lg backdrop-blur-lg hover:scale-105 md:hover:scale-110 transition-all duration-300 ease-out cursor-pointer rounded-2xl border-2 border-white/40 dark:border-white/20 hover:border-white/60 dark:hover:border-white/30 ring-1 ring-white/20 dark:ring-white/10"
          >
            <AnimatedThemeToggler className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-300 drop-shadow-sm" />
          </DockIcon>
        </Tooltip>
      </Dock>
    </div>
  );
}
