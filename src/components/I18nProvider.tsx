"use client";

import { useEffect } from 'react';
import '@/lib/i18n';

interface I18nProviderProps {
  children: React.ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  useEffect(() => {
    // Forzar la inicialización de i18next en el lado del cliente
    import('@/lib/i18n');
  }, []);

  return <>{children}</>;
}
