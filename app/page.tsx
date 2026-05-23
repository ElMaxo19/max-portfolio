"use client";

import { useState, useEffect } from "react";
import { ProfileSidebar, ThemeToggle, LanguageToggle } from "@/features/shared";
import { AboutSection } from "@/features/about";
import { ResumeSection } from "@/features/resume";
import { PortfolioSection } from "@/features/portfolio";
import { ContactSection } from "@/features/contact";
import {
  profileData,
  aboutData,
  resumeData,
  portfolioData,
  contactData,
  uiTranslations,
} from "@/lib/portfolio-data";

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const [language, setLanguage] = useState<"es" | "en">("es");

  useEffect(() => {
    // Initial load from localStorage
    const savedLanguage = localStorage.getItem("language") as "es" | "en" | null;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }

    // Listener for language changes from LanguageToggle
    const handleLanguageChange = () => {
      const currentLanguage = localStorage.getItem("language") as "es" | "en" | null;
      if (currentLanguage) {
        setLanguage(currentLanguage);
      }
    };

    window.addEventListener("languageChange", handleLanguageChange);
    return () => {
      window.removeEventListener("languageChange", handleLanguageChange);
    };
  }, []);

  const activeProfile = profileData[language];
  const activeAbout = aboutData[language];
  const activeResume = resumeData[language];
  const activePortfolio = portfolioData[language];
  const activeContact = contactData[language];
  const navTranslations = uiTranslations[language].nav;

  return (
    <div className="min-h-screen bg-background p-3 sm:p-4 md:p-6 lg:p-12">
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50 flex gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-6">
          <ProfileSidebar data={activeProfile} language={language} />

          {/* Main Content */}
          <main className="flex-1 bg-card rounded-xl md:rounded-2xl border border-border overflow-hidden">
            {/* Navigation */}
            <nav className="flex gap-1 sm:gap-2 md:gap-4 p-3 sm:p-4 md:p-6 border-b border-border overflow-x-auto scrollbar-hide">
              {["about", "resume", "portfolio", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`hover:cursor-pointer px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                    activeSection === section
                      ? "text-foreground bg-accent/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {navTranslations[section as keyof typeof navTranslations]}
                </button>
              ))}
            </nav>

            <div className="p-4 sm:p-5 md:p-6 lg:p-8">
              {activeSection === "about" && (
                <AboutSection data={activeAbout} language={language} />
              )}
              {activeSection === "resume" && (
                <ResumeSection data={activeResume} language={language} />
              )}
              {activeSection === "portfolio" && (
                <PortfolioSection data={activePortfolio} language={language} />
              )}
              {activeSection === "contact" && (
                <ContactSection data={activeContact} language={language} />
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
