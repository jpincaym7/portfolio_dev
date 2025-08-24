"use client";

import React from "react";
import { Phone, Github, Linkedin, Instagram } from "lucide-react";
import { useTranslationSafe } from '@/hooks/useTranslationSafe';
import { ContactForm } from "./ContactForm";
import { ContactCTA } from "./ContactCTA";
import { ContactOrbiting } from "./ContactOrbiting";

export function ContactSection() {
  const { t } = useTranslationSafe();
  
  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/jpincaym7",
      color: "hover:text-gray-400"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/tuusuario",
      color: "hover:text-blue-400"
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/pepsimanx12_/",
      color: "hover:text-pink-400"
    }
  ];

  const contactInfo = [
    {
      icon: () => (
        <svg
          width="40"
          height="40"
          viewBox="0 0 175.216 175.552"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="whatsapp-gradient"
              x1="85.915"
              x2="86.535"
              y1="32.567"
              y2="137.092"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#57d163" />
              <stop offset="1" stopColor="#23b33a" />
            </linearGradient>
          </defs>
          <path
            d="M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.313-6.179 22.558 23.146-6.069 2.235 1.324c9.387 5.571 20.15 8.517 31.126 8.523h.023c33.707 0 61.14-27.426 61.153-61.135a60.75 60.75 0 0 0-17.895-43.251 60.75 60.75 0 0 0-43.235-17.928z"
            fill="url(#whatsapp-gradient)"
          />
          <path
            d="M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647"
            fill="#ffffff"
            fillRule="evenodd"
          />
        </svg>
      ),
      label: "WhatsApp",
      value: "+593 96 366 7619",
      href: "https://wa.me/593963667619",
      tooltip: t('contact.whatsapp.tooltip')
    },
    {
      icon: () => (
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
      ),
      label: "Gmail",
      value: "pincayjordy8@gmail.com",
      href: "mailto:pincayjordy8@gmail.com",
      tooltip: t('contact.email.tooltip')
    },
    {
      icon: () => (
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
            fill="#0077B5"
          />
        </svg>
      ),
      label: "LinkedIn",
      value: "linkedin.com/in/david",
      href: "https://www.linkedin.com/in/jordy-david-pincay-murillo-9029502b8",
      tooltip: t('contact.linkedin.tooltip')
    },
    {
      icon: () => (
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
            fill="#1877F2"
          />
        </svg>
      ),
      label: "Facebook",
      value: "facebook.com/david",
      href: "https://www.facebook.com/david.pincay.559426",
      tooltip: t('contact.facebook.tooltip')
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Enhanced Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-gray-800 via-slate-700 to-gray-900 bg-clip-text text-transparent">
            {t('contact.title')}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('contact.description')}
          </p>
          
          {/* Decorative line */}
          <div className="flex items-center justify-center mt-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-indigo-500/50" />
            <div className="w-2 h-2 rounded-full bg-indigo-500 mx-4" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-indigo-500/50" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Information with Orbiting Circles */}
            <div className="space-y-8">
              <div className="group">
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mr-3">
                    <Phone className="w-4 h-4 text-indigo-500" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    {t('contact.contactMethods')}
                  </h3>
                </div>
                
                {/* Orbiting Circles Container */}
                <ContactOrbiting contactInfo={contactInfo} socialLinks={socialLinks} />
              </div>

              {/* Enhanced CTA Card */}
              <ContactCTA />
            </div>

            {/* Enhanced Contact Form */}
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
