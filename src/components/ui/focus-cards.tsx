"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";

type Card = {
  title: string;
  src: string;
  description?: string;
  githubUrl?: string;
  liveUrl?: string;
};

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: Card;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "rounded-xl relative bg-gray-100 dark:bg-neutral-900 overflow-hidden transition-all duration-300 ease-out",
        "ring-1 ring-gray-200/20 dark:ring-neutral-700/30 shadow-lg",
        // Mobile-first heights and responsive behavior
        "h-72 sm:h-80 md:h-96",
        // Mobile: no blur effect, better performance
        "md:hover:shadow-2xl",
        hovered !== null && hovered !== index && "md:blur-sm md:scale-[0.98]"
      )}
      style={{
        backfaceVisibility: 'hidden',
        perspective: '1000px',
      }}
    >
      <Image
        src={card.src}
        alt={card.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        quality={75} // Reduced for mobile performance
        priority={index < 2} // Only first 2 for mobile
        className="object-cover object-center"
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
      
      {/* Always visible content overlay - same as mobile for all devices */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
          <h3 className="text-lg font-bold text-white leading-tight">
            {card.title}
          </h3>
          {card.description && (
            <p className="text-sm text-gray-200 leading-relaxed line-clamp-2">
              {card.description}
            </p>
          )}
          <div className="flex gap-2 pt-1">
            {card.githubUrl && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(card.githubUrl, '_blank');
                }}
                className="flex items-center justify-center w-9 h-9 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full transition-all duration-200 active:scale-95"
                title="Ver en GitHub"
              >
                <Github size={16} className="text-white" />
              </button>
            )}
            {card.liveUrl && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(card.liveUrl, '_blank');
                }}
                className="flex items-center justify-center w-9 h-9 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full transition-all duration-200 active:scale-95"
                title="Ver sitio web"
              >
                <ExternalLink size={16} className="text-white" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
);

Card.displayName = "Card";

export function FocusCards({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div 
      className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 w-full"
      style={{
        willChange: 'transform',
        backfaceVisibility: 'hidden',
      }}
    >
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
