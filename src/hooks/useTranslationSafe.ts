"use client";

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function useTranslationSafe() {
  const { t, i18n } = useTranslation();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Durante el SSR y la hidratación inicial, usar valores por defecto en español
  const safeLng = isHydrated ? i18n.language : 'es';
  
  const safeT = (key: string) => {
    if (!isHydrated) {
      // Valores por defecto en español para evitar problemas de hidratación
      const defaults: Record<string, string> = {
        'hero.role': 'Estudiante de Ingeniería en Software',
        'hero.greeting': 'Hola, soy',
        'hero.viewProjects': 'Ver proyectos',
        'hero.about.specializedDeveloper': 'Desarrollador Especializado',
        'hero.about.scalableApps': 'aplicaciones web escalables',
        'hero.about.realValue': 'que generan valor real para empresas y usuarios.',
        'hero.about.workWithTech': 'Trabajo con tecnologías como',
        'hero.about.frontend': 'en el frontend, y',
        'hero.about.backend': 'en el backend para crear soluciones completas y escalables.',
        'tech.title': 'Tecnologías',
        'tech.description': 'Las herramientas y tecnologías que utilizo para crear experiencias digitales excepcionales',
        'projects.title': 'Proyectos',
        'projects.description': 'Una selección de proyectos que he desarrollado, mostrando diferentes tecnologías y enfoques de desarrollo',
        'tech_tooltips.react.title': 'React',
        'tech_tooltips.react.description': 'Biblioteca de JavaScript para construir interfaces de usuario interactivas y dinámicas.',
        'tech_tooltips.nextjs.title': 'Next.js',
        'tech_tooltips.nextjs.description': 'Framework de React para renderizado del lado del servidor y optimizaciones automáticas.',
        'tech_tooltips.vue.title': 'Vue',
        'tech_tooltips.vue.description': 'Framework progresivo de JavaScript para interfaces de usuario modernas.',
        'tech_tooltips.django.title': 'Django',
        'tech_tooltips.django.description': 'Framework web de Python para desarrollo rápido y diseño limpio.',
        'tech_tooltips.flask.title': 'Flask',
        'tech_tooltips.flask.description': 'Framework minimalista de Python con máxima flexibilidad.',
        'tech_tooltips.drf.title': 'Django REST Framework',
        'tech_tooltips.drf.description': 'Herramientas para construir APIs web robustas en Django.',
        'tech_tooltips.nodejs.title': 'Node.js',
        'tech_tooltips.nodejs.description': 'Entorno de JavaScript del lado del servidor para aplicaciones escalables.',
        'projects.smartwaste.title': 'SmartWaste',
        'projects.smartwaste.description': 'Una aplicación para la gestión de residuos sólidos, seccion educativa y ubicaciones de puntos de reciclajes mas cercanos.',
        'projects.mindhelper.title': 'MindHelper',
        'projects.mindhelper.description': 'Aplicación de gestión de tareas con funcionalidades de colaboración en tiempo real y notificaciones push.',
        'projects.gebraui.title': 'GebraUI',
        'projects.gebraui.description': 'Interfaz de usuario web, para el uso de calculadora grafica de funciones.',
        'projects.schoolhub.title': 'SchoolHub',
        'projects.schoolhub.description': 'Aplicacion web, para la gestión de una institución Educativa.',
        'navigation.home': 'Inicio',
        'navigation.technologies': 'Tecnologías',
        'navigation.projects': 'Proyectos',
        'navigation.contact': 'Contacto',
        'navigation.language': 'Idioma',
        'navigation.changeTheme': 'Cambiar tema',
        'contact.title': 'Hablemos',
        'contact.description': '¿Tienes un proyecto en mente? Me encantaría escuchar sobre él y ayudarte a hacerlo realidad',
        'contact.contactMethods': 'Medios de Contacto',
        'contact.whatsapp.tooltip': 'Contáctame por WhatsApp',
        'contact.email.tooltip': 'Envíame un correo electrónico',
        'contact.linkedin.tooltip': 'Conecta conmigo en LinkedIn',
        'contact.facebook.tooltip': 'Sígueme en Facebook',
    'contact.cta.title': '¿Listo para comenzar tu proyecto?',
    'contact.cta.description': 'Estoy disponible para proyectos freelance y oportunidades de colaboración. No dudes en contactarme para discutir tus ideas.',
    'contact.cta.status': 'Disponible ahora',
    'contact.form.title': 'Envíame un mensaje',
    'contact.form.name': 'Nombre',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Asunto',
    'contact.form.message': 'Mensaje',
    'contact.form.namePlaceholder': 'Tu nombre',
    'contact.form.emailPlaceholder': 'tu@email.com',
    'contact.form.subjectPlaceholder': '¿De qué quieres hablar?',
    'contact.form.messagePlaceholder': 'Cuéntame sobre tu proyecto...',
    'contact.form.sendButton': 'Enviar mensaje',
    'contact.form.sending': 'Enviando...',
    'contact.form.successMessage': '¡Mensaje enviado exitosamente!',
    'contact.form.errorMessage': 'Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.',
    'contact.form.validation.nameRequired': 'El nombre es requerido',
    'contact.form.validation.nameMinLength': 'El nombre debe tener al menos 2 caracteres',
    'contact.form.validation.nameMaxLength': 'El nombre no puede exceder 50 caracteres',
    'contact.form.validation.nameInvalid': 'El nombre solo puede contener letras y espacios',
    'contact.form.validation.emailRequired': 'El email es requerido',
    'contact.form.validation.emailInvalid': 'Por favor ingresa un email válido',
    'contact.form.validation.emailTooLong': 'El email es demasiado largo',
    'contact.form.validation.subjectRequired': 'El asunto es requerido',
    'contact.form.validation.subjectMinLength': 'El asunto debe tener al menos 3 caracteres',
    'contact.form.validation.subjectMaxLength': 'El asunto no puede exceder 100 caracteres',
    'contact.form.validation.messageRequired': 'El mensaje es requerido',
    'contact.form.validation.messageMinLength': 'El mensaje debe tener al menos 10 caracteres',
    'contact.form.validation.messageMaxLength': 'El mensaje no puede exceder 1000 caracteres',
      };
      return defaults[key] || key;
    }
    return t(key);
  };

  return { t: safeT, i18n, isHydrated, language: safeLng };
}
