import { useState } from "react";
import { ArrowRight, Calculator, PlayCircle, Sprout, Scale, IndianRupee } from "lucide-react";
import type { Language } from "../types";
import { t } from "../i18n/translations";

interface HomePageProps {
  language: Language;
  onStartCalculation: () => void;
  onLoadSample: () => void;
}

const HERO_IMAGE_PATH = "/src/assets/images/bihar_harvest_hero_1796457042435.jpg";

export function HomePage({ language, onStartCalculation, onLoadSample }: HomePageProps) {
  const copy = t(language);
  const [imgError, setImgError] = useState(false);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10">
      {/* Hero Section */}
      <section className="bg-white rounded-2xl border border-[#E2DFD5] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[#14532D] text-white flex items-center justify-center shrink-0">
                <Sprout className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1B6B32]">{copy.brandName}</p>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-[#14361C] leading-snug tracking-tight">
              {copy.heroTagline}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#4E5D52] max-w-2xl leading-relaxed">
              {copy.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={onStartCalculation}
                className="min-h-[52px] px-6 py-3.5 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] active:scale-[0.99] text-white font-semibold text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-sm"
              >
                <Calculator className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{copy.startCalculation}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onLoadSample}
                className="min-h-[52px] px-6 py-3.5 rounded-xl border border-[#14532D] bg-[#FAF8F2] hover:bg-[#EFECE2] active:scale-[0.99] text-[#14361C] font-semibold text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <PlayCircle className="w-5 h-5 text-[#1B6B32] shrink-0" aria-hidden="true" />
                <span>{copy.sampleExample}</span>
              </button>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-[#4E5D52]">{copy.sampleNote}</p>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px] bg-[#14361C]">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt={
                  language === "hi"
                    ? "बिहार के खेतों में फसल कटाई का दृश्य"
                    : "Farmers harvesting crops in sunlit fields of Bihar"
                }
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#FAF8F2] bg-gradient-to-br from-[#14361C] to-[#1B6B32]">
                <Sprout className="w-12 h-12 mb-3 opacity-90" aria-hidden="true" />
                <p className="font-semibold text-lg">{copy.brandName}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3 Simple Steps */}
      <section aria-labelledby="how-it-works-heading">
        <h2
          id="how-it-works-heading"
          className="text-xl sm:text-2xl font-bold text-[#14361C] mb-5"
        >
          {copy.howItWorksTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="bg-white rounded-2xl border border-[#E2DFD5] p-6">
            <div className="w-10 h-10 rounded-xl bg-[#EDF5EF] text-[#14532D] flex items-center justify-center mb-4">
              <Sprout className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#17241A]">{copy.step1Title}</h3>
            <p className="mt-2 text-sm sm:text-base text-[#4E5D52]">{copy.step1Desc}</p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2DFD5] p-6">
            <div className="w-10 h-10 rounded-xl bg-[#EDF5EF] text-[#14532D] flex items-center justify-center mb-4">
              <Scale className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#17241A]">{copy.step2Title}</h3>
            <p className="mt-2 text-sm sm:text-base text-[#4E5D52]">{copy.step2Desc}</p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2DFD5] p-6">
            <div className="w-10 h-10 rounded-xl bg-[#EDF5EF] text-[#14532D] flex items-center justify-center mb-4">
              <IndianRupee className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#17241A]">{copy.step3Title}</h3>
            <p className="mt-2 text-sm sm:text-base text-[#4E5D52]">{copy.step3Desc}</p>
          </div>
        </div>
      </section>

      {/* Informational / SEO Context */}
      <section className="bg-[#14361C] text-[#FAF8F2] rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg sm:text-xl font-bold">{copy.seoInfoTitle}</h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#E2DFD5] max-w-4xl leading-relaxed">
          {copy.seoInfoBody}
        </p>
      </section>
    </main>
  );
}
