import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Importar las traducciones
import enTranslation from '@/locales/en/translation.json';
import esTranslation from '@/locales/es/translation.json';

const resources = {
  en: {
    translation: enTranslation,
  },
  es: {
    translation: esTranslation,
  },
};

const isSSR = typeof window === 'undefined';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es', // Cambio a español como idioma por defecto
    lng: isSSR ? 'es' : undefined, // En SSR usar español
    debug: process.env.NODE_ENV === 'development',

    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },

    detection: {
      order: isSSR ? ['htmlTag'] : ['localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'i18nextLng',
      caches: isSSR ? [] : ['localStorage'],
    },

    react: {
      useSuspense: false, // Deshabilitar suspense para evitar problemas de hidratación
    },
  });

export default i18n;
