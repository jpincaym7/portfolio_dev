"use client";

import { useTranslationSafe } from '@/hooks/useTranslationSafe';
import { FocusCards } from "@/components/ui/focus-cards";

export interface Project {
  id: string;
  title: string;
  description: string;
  src: string; // Cambiado de image a src para compatibilidad con FocusCards
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export function ProjectsSection() {
  const { t } = useTranslationSafe();
  
  // Datos de ejemplo para los proyectos
  const projects: Project[] = [
    {
      id: "1",
      title: t('projects.smartwaste.title'),
      description: t('projects.smartwaste.description'),
      src: "https://raw.githubusercontent.com/jpincaym7/app_waste-detection/refs/heads/main/static/img/favicon.ico",
      technologies: ["React", "Next.js", "TypeScript", "Stripe", "Prisma"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/jpincaym7/app_waste-detection.git",
      featured: true
    },
    {
      id: "2",
      title: t('projects.mindhelper.title'),
      description: t('projects.mindhelper.description'),
      src: "https://i.ibb.co/Y4VdCWJD/mindhelper-logo.png",
      technologies: ["Django", "Express", "PostgreSQL", "Socket.io", "React"],
      liveUrl: "https://jpincaym77.pythonanywhere.com/",
      githubUrl: "https://github.com/jpincaym7/TaskManagerApp.git",
      featured: true
    },
    {
      id: "3",
      title: t('projects.gebraui.title'),
      description: t('projects.gebraui.description'),
      src: "https://i.ibb.co/3wy8ssX/logo.png",
      technologies: ["MathJS", "Next.js", "React", "Tailwind CSS"],
      liveUrl: "https://gebra-ui.vercel.app/",
      githubUrl: "https://github.com/jpincaym7/gebra-ui.git"
    },
    {
      id: "4",
      title: t('projects.schoolhub.title'),
      description: t('projects.schoolhub.description'),
      src: "https://i.ibb.co/GQCJjqzL/schoolhub.png",
      technologies: ["MathJS", "Next.js", "React", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/jpincaym7/Schoolhub.git"
    },
    {
      id: "5",
      title: t('projects.musicvault.title'),
      description: t('projects.musicvault.description'),
      src: "https://i.ibb.co/9mfkQCTK/back.jpg",
      technologies: ["MathJS", "Next.js", "React", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/jpincaym7/musicvault.git"
    },
  ];

  // Preparar las tarjetas para el componente FocusCards
  const focusCardsData = projects.map(project => ({
    title: project.title,
    src: project.src,
    description: project.description,
    githubUrl: project.githubUrl,
    liveUrl: project.liveUrl
  }));

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('projects.title')}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('projects.description')}
          </p>
        </div>

        {/* Focus Cards */}
        <div className="max-w-7xl mx-auto">
          <FocusCards cards={focusCardsData} />
        </div>
      </div>
    </section>
  );
}
