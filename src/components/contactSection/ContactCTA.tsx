"use client";

import React from "react";
import Image from "next/image";
import { useTranslationSafe } from "@/hooks/useTranslationSafe";

export function ContactCTA() {
  const { t } = useTranslationSafe();
  
  return (
    <div className="relative p-6 rounded-xl border border-border/50 backdrop-blur-sm overflow-hidden group" style={{backgroundColor: '#1C398E'}}>
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Hover image in corner */}
      <div className="absolute top-2 right-2 bottom-2 w-28 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out transform translate-x-6 group-hover:translate-x-0">
        <Image 
          src="https://i.ibb.co/4gYLwxtj/pne.png" 
          alt="Contact icon" 
          width={112} 
          height={112}
          className="w-full h-full object-contain"
        />
      </div>
      
      <div className="relative z-10 transition-all duration-150 ease-in-out group-hover:pr-32">
        <div className="flex items-center mb-3">
          <h4 className="text-lg font-semibold text-white">
            {t('contact.cta.title')}
          </h4>
        </div>
        <p className="text-white/80 text-sm leading-relaxed">
          {t('contact.cta.description')}
        </p>
        
        {/* Progress indicator */}
        <div className="mt-4 flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <div className="w-2 h-2 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-white font-medium">{t('contact.cta.status')}</span>
        </div>
      </div>
    </div>
  );
}
