"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const singleImage = {
  id: 1,
  src: "https://i.ibb.co/xSv8mPL9/jordy.jpg",
};

// Componente para el efecto de píxeles
const PixelEffect = ({ onComplete }: { onComplete: () => void }) => {
  const [loadedPixels, setLoadedPixels] = useState<number[]>([]);
  
  useEffect(() => {
    const totalPixels = 100; // 10x10 grid
    const pixelIndices = Array.from({ length: totalPixels }, (_, i) => i);
    
    // Mezclamos los índices para un efecto aleatorio
    const shuffledIndices = pixelIndices.sort(() => Math.random() - 0.5);
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < shuffledIndices.length) {
        setLoadedPixels(prev => [...prev, shuffledIndices[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 200); // Espera un poco antes de mostrar la imagen real
      }
    }, 15); // Velocidad de aparición de píxeles
    
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="absolute inset-0 grid grid-cols-10 grid-rows-10">
      {Array.from({ length: 100 }, (_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={loadedPixels.includes(i) ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="bg-black dark:bg-gray-800"
          style={{
            filter: "blur(0.5px)",
          }}
        />
      ))}
    </div>
  );
};

const ShuffleGrid = () => {
  const [showPixelEffect, setShowPixelEffect] = useState(true);

  const handlePixelComplete = () => {
    setShowPixelEffect(false);
  };

  return (
    <div className="w-full flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.25, 0.46, 0.45, 0.94],
          type: "spring",
          stiffness: 100
        }}
        className="relative w-[280px] h-[350px] md:w-[320px] md:h-[400px] rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-200 dark:ring-gray-700 bg-white dark:bg-gray-900"
      >
        <div className="relative w-full h-full">
          <AnimatePresence mode="wait">
            {showPixelEffect ? (
              <motion.div
                key="pixel-effect"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <PixelEffect onComplete={handlePixelComplete} />
              </motion.div>
            ) : (
              <motion.div
                key="actual-image"
                initial={{ opacity: 0, filter: "blur(8px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={singleImage.src}
                  alt="David - Desarrollador Full Stack"
                  fill
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  style={{
                    imageRendering: "auto",
                  }}
                  priority
                  quality={95}
                  sizes="(max-width: 768px) 280px, 320px"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyv"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Borde interno sutil */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 dark:ring-white/10 pointer-events-none" />
      </motion.div>
    </div>
  );
};

export default ShuffleGrid;
