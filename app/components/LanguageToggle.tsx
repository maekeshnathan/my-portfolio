"use client";

import React from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { IconGlobe } from "./Icons";

interface LanguageToggleProps {
  compact?: boolean;
}

export default function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageToggle.ariaLabel}
      className={`inline-flex items-center border border-black/15 bg-white shrink-0 ${
        compact ? "h-9" : "h-9"
      }`}
    >
      {!compact && (
        <span
          className="px-2 text-[#7D7789] border-r border-black/10 flex items-center justify-center h-full"
          aria-hidden="true"
        >
          <IconGlobe className="w-3.5 h-3.5" />
        </span>
      )}
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label={t.languageToggle.switchToEnglish}
        aria-pressed={language === "en"}
        className={`h-full px-2.5 text-[11px] font-heading font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
          language === "en"
            ? "bg-[#333333] text-white"
            : "text-[#7D7789] hover:text-[#333333] hover:bg-[#F6FBFF]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("fr")}
        aria-label={t.languageToggle.switchToFrench}
        aria-pressed={language === "fr"}
        className={`h-full px-2.5 text-[11px] font-heading font-semibold uppercase tracking-[0.12em] border-l border-black/10 transition-colors cursor-pointer ${
          language === "fr"
            ? "bg-[#333333] text-white"
            : "text-[#7D7789] hover:text-[#333333] hover:bg-[#F6FBFF]"
        }`}
      >
        FR
      </button>
    </div>
  );
}
