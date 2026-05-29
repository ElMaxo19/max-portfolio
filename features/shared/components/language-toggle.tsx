"use client";

import { useEffect, useState } from "react";

export function LanguageToggle() {
  const [language, setLanguage] = useState<"es" | "en">("es");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as
      | "es"
      | "en"
      | null;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === "es" ? "en" : "es";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    // Dispatch custom event for future i18n integration
    window.dispatchEvent(new Event("languageChange"));
  };

  return (
    <button
      onClick={toggleLanguage}
      className="bg-secondary w-12 h-12 rounded-xl border border-border flex flex-col items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-lg group select-none hover:cursor-pointer"
      aria-label="Toggle language"
    >
      <span className="font-bold text-[10px] tracking-wider text-accent">
        {language.toUpperCase()}
      </span>
    </button>
  );
}
