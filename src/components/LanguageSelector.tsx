"use client";

import { useTranslationSafe } from '@/hooks/useTranslationSafe';

const LanguageSelector = () => {
  const { i18n, language } = useTranslationSafe();

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="fixed top-4 right-4 md:top-6 md:right-6 z-40">
      <button
        onClick={toggleLanguage}
        className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-2.5 
                   bg-white/80 dark:bg-black/80 backdrop-blur-md 
                   border border-white/30 dark:border-white/20 
                   rounded-full shadow-lg hover:shadow-xl
                   transition-all duration-300 ease-out
                   hover:scale-105 active:scale-95
                   text-gray-700 dark:text-gray-300
                   hover:bg-white/90 dark:hover:bg-black/90
                   group"
        title={`${language === 'en' ? 'Cambiar a Español' : 'Switch to English'}`}
      >
        {/* Bandera actual */}
        <div className="w-5 h-5 md:w-6 md:h-6 rounded-full overflow-hidden shadow-sm group-hover:scale-110 transition-transform duration-300">
          {language === 'en' ? (
            // Bandera de España
            <div className="w-full h-full bg-gradient-to-b from-red-500 via-yellow-400 to-red-500 relative">
              <div className="absolute inset-y-1/4 left-0 right-0 bg-yellow-400"></div>
            </div>
          ) : (
            // Bandera de Reino Unido
            <div className="w-full h-full bg-blue-800 relative">
              {/* Cruz de San Jorge (roja) */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-1 bg-red-600"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-full w-1 bg-red-600"></div>
              </div>
              {/* Líneas diagonales blancas */}
              <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-full h-px bg-white transform rotate-45 origin-left"></div>
                <div className="absolute top-0 right-0 w-full h-px bg-white transform -rotate-45 origin-right"></div>
              </div>
            </div>
          )}
        </div>
        
        <span className="text-sm md:text-base font-medium">
          {language === 'en' ? 'ES' : 'EN'}
        </span>
      </button>
    </div>
  );
};

export default LanguageSelector;
