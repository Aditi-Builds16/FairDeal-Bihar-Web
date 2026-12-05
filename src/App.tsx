import { useEffect, useMemo, useState } from "react";
import type { BuyerDraft, Language, StepId } from "./types";
import { createEmptyBuyer, getSampleScenario } from "./data/crops";
import {
  computeComparison,
  getDisplayCropName,
  parseNonNegativeInput,
} from "./utils/calculator";
import { t } from "./i18n/translations";
import { Header } from "./components/Header";
import { StepProgress } from "./components/StepProgress";
import { HomePage } from "./components/HomePage";
import { CropStep } from "./components/CropStep";
import { BuyersStep } from "./components/BuyersStep";
import { ResultsStep } from "./components/ResultsStep";
import { ResetConfirmModal } from "./components/ResetConfirmModal";

const STORAGE_KEY = "fairdeal_bihar_state_v1";

interface PersistedState {
  language: Language;
  step: StepId;
  cropId: string;
  customCropName: string;
  quantityQuintals: string;
  buyers: BuyerDraft[];
}

function getInitialState(): PersistedState {
  const defaultState: PersistedState = {
    language: "hi",
    step: "home",
    cropId: "",
    customCropName: "",
    quantityQuintals: "",
    buyers: [createEmptyBuyer(1, "hi"), createEmptyBuyer(2, "hi")],
  };

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      language: parsed.language === "en" ? "en" : "hi",
      step:
        parsed.step === "crop" || parsed.step === "buyers" || parsed.step === "results"
          ? parsed.step
          : "home",
      cropId: typeof parsed.cropId === "string" ? parsed.cropId : "",
      customCropName: typeof parsed.customCropName === "string" ? parsed.customCropName : "",
      quantityQuintals:
        typeof parsed.quantityQuintals === "string" ? parsed.quantityQuintals : "",
      buyers:
        Array.isArray(parsed.buyers) && parsed.buyers.length >= 2
          ? parsed.buyers
          : defaultState.buyers,
    };
  } catch {
    return defaultState;
  }
}

export default function App() {
  const initial = useMemo(() => getInitialState(), []);

  const [language, setLanguage] = useState<Language>(initial.language);
  const [step, setStep] = useState<StepId>(initial.step);
  const [cropId, setCropId] = useState<string>(initial.cropId);
  const [customCropName, setCustomCropName] = useState<string>(initial.customCropName);
  const [quantityQuintals, setQuantityQuintals] = useState<string>(initial.quantityQuintals);
  const [buyers, setBuyers] = useState<BuyerDraft[]>(initial.buyers);
  const [showResetModal, setShowResetModal] = useState(false);

  const copy = t(language);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        language,
        step,
        cropId,
        customCropName,
        quantityQuintals,
        buyers,
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [language, step, cropId, customCropName, quantityQuintals, buyers]);

  const parsedQty = parseNonNegativeInput(quantityQuintals);
  const displayCropName = getDisplayCropName(cropId, customCropName, language);

  const isCropValid = Boolean(
    cropId &&
      (cropId !== "other" || customCropName.trim()) &&
      Number.isFinite(parsedQty) &&
      parsedQty > 0
  );

  const comparisonSummary = useMemo(() => {
    if (!isCropValid) return null;
    return computeComparison(displayCropName, parsedQty, buyers);
  }, [isCropValid, displayCropName, parsedQty, buyers]);

  const canAccessResults = Boolean(comparisonSummary);

  // If user is on results/buyers with invalid state (e.g. from storage), fall back safely
  const activeStep: StepId =
    step === "results" && !comparisonSummary
      ? isCropValid
        ? "buyers"
        : "crop"
      : step === "buyers" && !isCropValid
      ? "crop"
      : step;

  function navigateTo(target: StepId) {
    if (target === "buyers" && !isCropValid) {
      setStep("crop");
    } else if (target === "results" && !comparisonSummary) {
      setStep(isCropValid ? "buyers" : "crop");
    } else {
      setStep(target);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleToggleLanguage() {
    setLanguage((prev) => (prev === "hi" ? "en" : "hi"));
  }

  function handleLoadSample() {
    const sample = getSampleScenario(language);
    setCropId(sample.cropId);
    setCustomCropName(sample.customCropName);
    setQuantityQuintals(sample.quantityQuintals);
    setBuyers(sample.buyers);
    setStep("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleChangeBuyer(
    id: string,
    field: keyof Omit<BuyerDraft, "id">,
    value: string
  ) {
    setBuyers((prev) => prev.map((b) => (b.id === id ? { ...b, [field]: value } : b)));
  }

  function handleAddBuyer() {
    setBuyers((prev) => {
      if (prev.length >= 5) return prev;
      return [...prev, createEmptyBuyer(prev.length + 1, language)];
    });
  }

  function handleRemoveBuyer(id: string) {
    setBuyers((prev) => {
      if (prev.length <= 2) return prev;
      return prev.filter((b) => b.id !== id);
    });
  }

  function handleConfirmReset() {
    setCropId("");
    setCustomCropName("");
    setQuantityQuintals("");
    setBuyers([createEmptyBuyer(1, language), createEmptyBuyer(2, language)]);
    setShowResetModal(false);
    setStep("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#17241A]">
      <Header
        language={language}
        currentStep={activeStep}
        canAccessResults={canAccessResults}
        onToggleLanguage={handleToggleLanguage}
        onNavigate={navigateTo}
      />

      {activeStep !== "home" && (
        <StepProgress
          language={language}
          currentStep={activeStep}
          canAccessBuyers={isCropValid}
          canAccessResults={canAccessResults}
          onSelectStep={navigateTo}
        />
      )}

      <div className="flex-1">
        {activeStep === "home" && (
          <HomePage
            language={language}
            onStartCalculation={() => navigateTo("crop")}
            onLoadSample={handleLoadSample}
          />
        )}

        {activeStep === "crop" && (
          <CropStep
            language={language}
            cropId={cropId}
            customCropName={customCropName}
            quantityQuintals={quantityQuintals}
            onChangeCropId={setCropId}
            onChangeCustomCropName={setCustomCropName}
            onChangeQuantity={setQuantityQuintals}
            onBack={() => navigateTo("home")}
            onNext={() => navigateTo("buyers")}
            onRequestReset={() => setShowResetModal(true)}
          />
        )}

        {activeStep === "buyers" && (
          <BuyersStep
            language={language}
            cropName={displayCropName}
            quantityQuintals={parsedQty}
            buyers={buyers}
            onChangeBuyer={handleChangeBuyer}
            onAddBuyer={handleAddBuyer}
            onRemoveBuyer={handleRemoveBuyer}
            onBack={() => navigateTo("crop")}
            onNext={() => navigateTo("results")}
            onRequestReset={() => setShowResetModal(true)}
          />
        )}

        {activeStep === "results" && comparisonSummary && (
          <ResultsStep
            language={language}
            summary={comparisonSummary}
            onEditBuyers={() => navigateTo("buyers")}
            onEditCrop={() => navigateTo("crop")}
            onRequestReset={() => setShowResetModal(true)}
          />
        )}
      </div>

      <footer className="mt-10 border-t border-[#E2DFD5] bg-[#F3EFE4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 text-center text-xs sm:text-sm text-[#4E5D52]">
          {copy.footerText}
        </div>
      </footer>

      <ResetConfirmModal
        language={language}
        isOpen={showResetModal}
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}
