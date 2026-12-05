import type { Language, StepId } from "../types";
import { t } from "../i18n/translations";

interface StepProgressProps {
  language: Language;
  currentStep: Exclude<StepId, "home">;
  canAccessBuyers: boolean;
  canAccessResults: boolean;
  onSelectStep: (step: StepId) => void;
}

export function StepProgress({
  language,
  currentStep,
  canAccessBuyers,
  canAccessResults,
  onSelectStep,
}: StepProgressProps) {
  const copy = t(language);

  const steps: Array<{ id: Exclude<StepId, "home">; label: string; enabled: boolean }> = [
    { id: "crop", label: copy.stepCropLabel, enabled: true },
    { id: "buyers", label: copy.stepBuyersLabel, enabled: canAccessBuyers },
    { id: "results", label: copy.stepResultsLabel, enabled: canAccessResults },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-2">
      <div
        role="tablist"
        aria-label="Calculator steps"
        className="grid grid-cols-3 gap-2 p-1.5 bg-[#EFECE2] rounded-xl border border-[#E2DFD5]"
      >
        {steps.map((step) => {
          const isActive = currentStep === step.id;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={!step.enabled}
              onClick={() => {
                if (step.enabled) onSelectStep(step.id);
              }}
              className={`min-h-[44px] px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all truncate ${
                isActive
                  ? "bg-[#14532D] text-white shadow-sm cursor-default"
                  : step.enabled
                  ? "text-[#17241A] hover:bg-white/70 cursor-pointer"
                  : "text-[#8A948B] cursor-not-allowed opacity-70"
              }`}
            >
              {step.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
