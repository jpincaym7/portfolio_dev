"use client";

import React from "react";
import { Mail } from "lucide-react";
import { OrbitingCircles } from "@/components/magicui/orbiting-circles";

interface ContactInfo {
  icon: () => React.JSX.Element;
  label: string;
  value: string;
  href: string;
  tooltip: string;
}

interface SocialLink {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  url: string;
  color: string;
}

interface ContactOrbitingProps {
  contactInfo: ContactInfo[];
  socialLinks: SocialLink[];
}

export function ContactOrbiting({ contactInfo, socialLinks }: ContactOrbitingProps) {
  return (
    <div className="relative flex h-[400px] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-card/30 backdrop-blur-sm">
      <div className="relative flex h-full w-full items-center justify-center">
        {/* Center element */}
        <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-card/60 backdrop-blur-sm">
          <Mail className="h-8 w-8 text-indigo-500" />
        </div>
        
        {/* Orbiting Icons */}
        <OrbitingCircles iconSize={60} radius={120} duration={15}>
          {contactInfo.map((contact, index) => (
            <div
              key={index}
              className="group/orbit relative"
              title={contact.tooltip}
            >
              <a
                href={contact.href}
                target={contact.href.startsWith('http') ? "_blank" : "_self"}
                rel={contact.href.startsWith('http') ? "noopener noreferrer" : ""}
                className="flex h-full w-full items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:scale-110 hover:shadow-lg hover:shadow-indigo-500/25"
              >
                <contact.icon />
              </a>
              
              {/* Tooltip */}
              <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-card/90 backdrop-blur-sm border border-border/50 rounded-lg px-3 py-2 opacity-0 group-hover/orbit:opacity-100 transition-all duration-300 pointer-events-none z-20 whitespace-nowrap">
                <div className="text-sm font-medium text-foreground">{contact.label}</div>
                <div className="text-xs text-muted-foreground">{contact.value}</div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-card/90"></div>
              </div>
            </div>
          ))}
        </OrbitingCircles>
        
        {/* Social Media orbit layer */}
        <OrbitingCircles iconSize={50} radius={160} duration={20} reverse>
          {socialLinks.map((social, index) => (
            <div
              key={`social-${index}`}
              className="group/social-orbit relative"
              title={`Sígueme en ${social.name}`}
            >
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full w-full items-center justify-center rounded-full bg-card/70 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25"
              >
                <social.icon className="w-6 h-6 text-muted-foreground hover:text-purple-400 transition-colors duration-300" />
              </a>
              
              {/* Social tooltip */}
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-card/90 backdrop-blur-sm border border-border/50 rounded-lg px-2 py-1 opacity-0 group-hover/social-orbit:opacity-100 transition-all duration-300 pointer-events-none z-20 whitespace-nowrap">
                <div className="text-xs font-medium text-foreground">{social.name}</div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-3 border-transparent border-t-card/90"></div>
              </div>
            </div>
          ))}
        </OrbitingCircles>

        {/* Decorative orbit with different speed */}
        <OrbitingCircles iconSize={35} radius={200} duration={30}>
          <div className="flex h-full w-full items-center justify-center rounded-full bg-card/40 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-indigo-400/60"></div>
          </div>
          <div className="flex h-full w-full items-center justify-center rounded-full bg-card/40 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-purple-400/60"></div>
          </div>
          <div className="flex h-full w-full items-center justify-center rounded-full bg-card/40 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-pink-400/60"></div>
          </div>
        </OrbitingCircles>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-400/30 rounded-full animate-pulse" />
      <div className="absolute bottom-6 left-6 w-1 h-1 bg-purple-400/40 rounded-full animate-pulse delay-1000" />
      <div className="absolute top-1/3 left-8 w-1.5 h-1.5 bg-pink-400/30 rounded-full animate-pulse delay-2000" />
    </div>
  );
}
