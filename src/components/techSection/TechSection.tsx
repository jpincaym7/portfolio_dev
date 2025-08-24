"use client";

import { useTranslationSafe } from '@/hooks/useTranslationSafe';
import { IconCloudDemo } from "@/components/animated/usageIcon";
import { SafariDemo } from "@/components/animated/videoUsage";
import { Marquee } from "@/components/magicui/marquee";

export function TechSection() {
  const { t } = useTranslationSafe();
  
  return (
    <section className="py-8 sm:py-12 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('tech.title')}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('tech.description')}
          </p>
        </div>
        
        {/* Tech Stack Marquee */}
        <div className="relative max-w-7xl mx-auto mb-8 sm:mb-12 opacity-75">
          <Marquee pauseOnHover className="[--duration:30s] mb-3">
            {[
              "React", "Next.js", "TypeScript", "JavaScript", "Node.js",
              "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "MongoDB",
              "Git", "Docker", "AWS", "Vercel", "Figma"
            ].map((tech) => (
              <div
                key={tech}
                className="mx-2 sm:mx-3 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm 
                         bg-muted/30 text-muted-foreground rounded-md sm:rounded-lg 
                         border border-border/20 hover:bg-muted/50 hover:text-foreground 
                         transition-all duration-200 backdrop-blur-sm whitespace-nowrap
                         shadow-sm hover:shadow-md"
              >
                {tech}
              </div>
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:25s]">
            {[
              "Prisma", "Express.js", "HTML5", "CSS3", "Sass", 
              "Redux", "Zustand", "Firebase", "Stripe", "Framer Motion"
            ].map((tech) => (
              <div
                key={tech}
                className="mx-2 sm:mx-3 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm 
                         bg-muted/30 text-muted-foreground rounded-md sm:rounded-lg 
                         border border-border/20 hover:bg-muted/50 hover:text-foreground 
                         transition-all duration-200 backdrop-blur-sm whitespace-nowrap
                         shadow-sm hover:shadow-md"
              >
                {tech}
              </div>
            ))}
          </Marquee>
          {/* Gradientes para efecto fade en los bordes */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 sm:w-1/8 bg-gradient-to-r from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 sm:w-1/8 bg-gradient-to-l from-background"></div>
        </div>
        
        {/* Interactive Cloud and Video Demo */}
        <div className="mb-4 sm:mb-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            {/* Icon Cloud - Izquierda */}
            <div className="order-2 lg:order-1">
              <div className="h-[350px] sm:h-[400px] lg:h-[450px] flex items-center justify-center">
                <IconCloudDemo />
              </div>
            </div>
            
            {/* Video Usage - Derecha */}
            <div className="order-1 lg:order-2">
              <div className="h-[350px] sm:h-[400px] lg:h-[450px] flex items-center justify-center">
                <div className="w-full max-w-lg mx-auto">
                  <SafariDemo />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}