"use client";

import React from "react";
import { useTranslationSafe } from '@/hooks/useTranslationSafe';
import TechTooltip from "./TechTooltip";

const AboutSection = () => {
  const { t } = useTranslationSafe();
  
  return (
    <div className="text-base md:text-lg text-slate-700 dark:text-slate-300 my-4 md:my-6 leading-relaxed space-y-4">
      <p className="mb-4">
        <em className="text-slate-600 dark:text-slate-400">{t('hero.about.specializedDeveloper')}</em>{" "}
        en crear <strong className="text-slate-800 dark:text-slate-200">{t('hero.about.scalableApps')}</strong> {t('hero.about.realValue')}
      </p>
      
      <p className="mb-4">
        <em className="text-slate-600 dark:text-slate-400">{t('hero.about.workWithTech')}</em>{" "}
        <TechTooltip
          title={t('tech_tooltips.react.title')}
          description={t('tech_tooltips.react.description')}
          image="https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          isPopover={true}
        >
          <em><strong className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">React</strong></em>
        </TechTooltip>
        ,{" "}
        <TechTooltip
          title={t('tech_tooltips.nextjs.title')}
          description={t('tech_tooltips.nextjs.description')}
          image="https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          isPopover={true}
        >
          <em><strong className="text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">Next.js</strong></em>
        </TechTooltip>
        ,{" "}
        <TechTooltip
          title={t('tech_tooltips.vue.title')}
          description={t('tech_tooltips.vue.description')}
          image="https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          isPopover={true}
        >
          <em><strong className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors">Vue</strong></em>
        </TechTooltip>{" "}
        <em className="text-slate-600 dark:text-slate-400">{t('hero.about.frontend')}</em>{" "}
        <TechTooltip
          title={t('tech_tooltips.django.title')}
          description={t('tech_tooltips.django.description')}
          image="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          isPopover={true}
        >
          <em><strong className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">Django</strong></em>
        </TechTooltip>
        ,{" "}
        <TechTooltip
          title={t('tech_tooltips.flask.title')}
          description={t('tech_tooltips.flask.description')}
          image="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          isPopover={true}
        >
          <em><strong className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors">Flask</strong></em>
        </TechTooltip>
        ,{" "}
        <TechTooltip
          title={t('tech_tooltips.drf.title')}
          description={t('tech_tooltips.drf.description')}
          image="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          isPopover={true}
        >
          <em><strong className="text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors">DRF</strong></em>
        </TechTooltip>
        ,{" "}
        <TechTooltip
          title={t('tech_tooltips.nodejs.title')}
          description={t('tech_tooltips.nodejs.description')}
          image="https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          isPopover={true}
        >
          <em><strong className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-300 transition-colors">Node.js</strong></em>
        </TechTooltip>{" "}
        <em className="text-slate-600 dark:text-slate-400">{t('hero.about.backend')}</em>
      </p>
    </div>
  );
};

export default AboutSection;
