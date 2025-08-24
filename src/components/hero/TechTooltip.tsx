"use client";
import React from "react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";

interface TechTooltipProps {
  children: React.ReactNode;
  title: string;
  description: string;
  image?: string;
  isPopover?: boolean;
}

const TechTooltip = ({ children, title, description, image, isPopover = false }: TechTooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Detectar si es móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isMobile) {
      // En móviles, alternar visibilidad con tap
      setIsVisible(!isVisible);
    } else {
      // En desktop, mostrar con hover
      setIsVisible(true);
    }
    
    const rect = e.currentTarget.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    
    if (isMobile) {
      // Para móviles, posicionar de manera más inteligente
      const tooltipWidth = isPopover ? 280 : 200;
      const tooltipHeight = isPopover ? 200 : 80;
      
      let x = rect.left + rect.width / 2;
      let y = rect.top - 16;
      
      // Ajustar horizontalmente si se sale de la pantalla
      if (x + tooltipWidth / 2 > viewportWidth - 16) {
        x = viewportWidth - tooltipWidth / 2 - 16;
      }
      if (x - tooltipWidth / 2 < 16) {
        x = tooltipWidth / 2 + 16;
      }
      
      // Ajustar verticalmente si se sale de la pantalla
      if (y - tooltipHeight < 16) {
        y = rect.bottom + 16; // Mostrar abajo del elemento
      }
      
      setPosition({ x, y });
    } else {
      // Para desktop, mantener comportamiento original
      setPosition({
        x: rect.left + rect.width / 2,
        y: rect.top - 16
      });
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setIsVisible(false);
    }
  };

  // Cerrar tooltip en móviles al hacer tap fuera
  useEffect(() => {
    if (!isMobile || !isVisible) return;
    
    const handleClickOutside = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-tooltip-trigger]') && !target.closest('[data-tooltip-content]')) {
        setIsVisible(false);
      }
    };
    
    // Usar un pequeño delay para evitar que se cierre inmediatamente
    const timeoutId = setTimeout(() => {
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('click', handleClickOutside);
    }, 100);
    
    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMobile, isVisible]);

  const tooltipContent = isVisible && mounted ? (
    <div
      className="fixed z-50 pointer-events-none"
      style={{
        left: position.x,
        top: position.y,
        transform: isMobile && position.y > window.innerHeight / 2 ? 
          'translate(-50%, 0%)' : 'translate(-50%, -100%)'
      }}
      data-tooltip-content
    >
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={`bg-gradient-to-br from-white to-gray-50 border border-gray-200/50 rounded-xl shadow-xl backdrop-blur-sm relative overflow-hidden ${
          isPopover ? 
            (isMobile ? 'p-4 w-72 max-w-[calc(100vw-2rem)]' : 'p-5 w-80') : 
            (isMobile ? 'px-3 py-2 max-w-[calc(100vw-2rem)]' : 'px-4 py-3 max-w-xs')
        }`}
        style={{
          boxShadow: isMobile ? 
            '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' :
            '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }}
      >
        {/* Efecto de brillo sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="relative z-10">
          {isPopover && image && (
            <div className="relative overflow-hidden rounded-lg mb-3">
              <Image 
                src={image} 
                alt={title}
                width={isMobile ? 288 : 320}
                height={isMobile ? 96 : 128}
                className={`w-full object-cover transition-transform duration-300 hover:scale-105 ${
                  isMobile ? 'h-24' : 'h-32'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          )}
          <div className={`font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent ${
            isPopover ? 
              (isMobile ? 'text-base mb-2' : 'text-lg mb-3') : 
              (isMobile ? 'text-xs mb-1' : 'text-sm mb-2')
          }`}>
            {title}
          </div>
          <div className={`text-gray-700 ${
            isPopover ? 
              (isMobile ? 'text-xs leading-relaxed' : 'text-sm leading-relaxed') : 
              (isMobile ? 'text-xs' : 'text-xs')
          }`}>
            {description}
          </div>
          
          {/* Indicador de tap para cerrar en móviles */}
          {isMobile && (
            <div className="mt-2 text-center">
              <span className="text-xs text-gray-400">Toca para cerrar</span>
            </div>
          )}
        </div>
        
        {/* Flecha del tooltip - ajustada para móviles */}
        <div 
          className={`absolute left-1/2 transform -translate-x-1/2 ${
            isMobile && position.y > window.innerHeight / 2 ? 'bottom-full' : 'top-full'
          }`}
          style={{ marginTop: isMobile && position.y > window.innerHeight / 2 ? '1px' : '-1px' }}
        >
          <div className={`w-3 h-3 bg-gradient-to-br from-white to-gray-50 border-gray-200/50 transform ${
            isMobile && position.y > window.innerHeight / 2 ? 
              'border-l border-t -rotate-45' : 
              'border-r border-b rotate-45'
          }`}></div>
        </div>
      </motion.div>
    </div>
  ) : null;

  return (
    <>
      <span
        className="relative text-indigo-600 hover:text-indigo-700 cursor-pointer font-medium transition-all duration-300 group"
        onMouseEnter={isMobile ? undefined : handleInteraction}
        onMouseLeave={handleMouseLeave}
        onTouchEnd={isMobile ? handleInteraction : undefined}
        style={{ touchAction: isMobile ? 'manipulation' : 'auto' }}
        data-tooltip-trigger
      >
        {children}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-200 to-purple-200 opacity-50"></span>
      </span>
      
      {mounted && typeof document !== 'undefined' && tooltipContent && 
        createPortal(tooltipContent, document.body)
      }
    </>
  );
};

export default TechTooltip;
