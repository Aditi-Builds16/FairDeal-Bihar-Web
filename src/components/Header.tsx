import { Sprout, Globe } from "lucide-react";
import type { Language, StepId } from "../types";
import { t } from "../i18n/translations";

interface HeaderProps {
  language: Language;
  currentStep: StepId;
  canAccessResults: boolean;
  onToggleLanguage: () => void;
  onNavigate: (step: StepId) => void;
}

export function Header({
  language,
  currentStep,
  canAccessResults,
  onToggleLanguage,
  onNavigate,
}: HeaderProps) {
  const copy = t(language);

  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F2]/95 backdrop-blur-sm border-b border-[#E2DFD5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-left min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B32] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={copy.brandName}
        >
          <span className="w-8 h-8 rounded-lg bg-[#14532D] text-white flex items-center justify-center shrink-0">
            <Sprout className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-[#14361C]">
            {copy.brandName}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4E5D52]"
        >
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className={`min-h-[44px] px-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#14361C] ${
              currentStep === "home"
                ? "text-[#14361C] font-semibold underline decoration-2 underline-offset-8 decoration-[#1B6B32]"
                : ""
            }`}
          >
            {copy.navHome}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("crop")}
            className={`min-h-[44px] px-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#14361C] ${
              currentStep === "crop"
                ? "text-[#14361C] font-semibold underline decoration-2 underline-offset-8 decoration-[#1B6B32]"
                : ""
            }`}
          >
            {copy.navCrop}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("buyers")}
            className={`min-h-[44px] px-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#14361C] ${
              currentStep === "buyers"
                ? "text-[#14361C] font-semibold underline decoration-2 underline-offset-8 decoration-[#1B6B32]"
                : ""
            }`}
          >
            {copy.navBuyers}
          </button>
          <button
            type="button"
            onClick={() => onNavigate(canAccessResults ? "results" : "buyers")}
            className={`min-h-[44px] px-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#14361C] ${
              currentStep === "results"
                ? "text-[#14361C] font-semibold underline decoration-2 underline-offset-8 decoration-[#1B6B32]"
                : ""
            }`}
          >
            {copy.navResults}
          </button>
        </nav>

        {/* Zone 3: Language Toggle Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#C9C4B5] bg-white text-[#14361C] text-sm font-semibold flex items-center gap-2 hover:bg-[#F3EFE4] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B32]"
            aria-label={language === "hi" ? "Switch language to English" : "भाषा हिंदी में बदलें"}
          >
            <Globe className="w-4 h-4 text-[#1B6B32]" aria-hidden="true" />
            <span>{copy.langToggleLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
