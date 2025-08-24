import ShuffleHero from "@/components/heroSection";
import { TechSection } from "@/components/techSection";
import { ProjectsSection } from "@/components/projectsSection";
import { ContactSection } from "@/components/contactSection";
import { DockDemo } from "@/components/animated/dockUsage";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <div id="hero" className="min-h-screen flex items-center justify-center p-4">
          <ShuffleHero />
        </div>
        
        {/* Tech Section */}
        <div id="tech" className="w-full -mt-4 md:-mt-6 lg:-mt-8">
          <TechSection />
        </div>

        {/* Projects Section */}
        <div id="projects" className="w-full">
          <ProjectsSection />
        </div>

        {/* Contact Section - Placeholder for future implementation */}
        <div id="contact" className="w-full ">
          <ContactSection />
        </div>
      </main>

      {/* Navigation Dock */}
      <DockDemo />
    </>
  );
}
