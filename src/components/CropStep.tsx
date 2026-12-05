import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Wheat } from "lucide-react";
import type { Language } from "../types";
import { CROP_OPTIONS, QUICK_QUANTITIES } from "../data/crops";
import { parseNonNegativeInput, sanitizeDecimalInput } from "../utils/calculator";
import { t } from "../i18n/translations";

interface CropStepProps {
  language: Language;
  cropId: string;
  customCropName: string;
  quantityQuintals: string;
  onChangeCropId: (id: string) => void;
  onChangeCustomCropName: (name: string) => void;
  onChangeQuantity: (qty: string) => void;
  onBack: () => void;
  onNext: () => void;
  onRequestReset: () => void;
}

export function CropStep({
  language,
  cropId,
  customCropName,
  quantityQuintals,
  onChangeCropId,
  onChangeCustomCropName,
  onChangeQuantity,
  onBack,
  onNext,
  onRequestReset,
}: CropStepProps) {
  const copy = t(language);
  const [errors, setErrors] = useState<{ crop?: string; customCrop?: string; quantity?: string }>(
    {}
  );

  function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: { crop?: string; customCrop?: string; quantity?: string } = {};

    if (!cropId) {
      nextErrors.crop = copy.errSelectCrop;
    }
    if (cropId === "other" && !customCropName.trim()) {
      nextErrors.customCrop = copy.errCustomCrop;
    }

    const qty = parseNonNegativeInput(quantityQuintals);
    if (!Number.isFinite(qty) || qty <= 0) {
      nextErrors.quantity = copy.errInvalidQuantity;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onNext();
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <form
        onSubmit={handleContinue}
        noValidate
        className="bg-white rounded-2xl border border-[#E2DFD5] p-5 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2DFD5]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EDF5EF] text-[#14532D] flex items-center justify-center shrink-0">
              <Wheat className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#14361C]">
                {copy.cropPageTitle}
              </h1>
              <p className="text-sm sm:text-base text-[#4E5D52] mt-0.5">{copy.cropPageDesc}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestReset}
            className="min-h-[44px] px-3 py-2 rounded-xl border border-[#E2DFD5] text-xs sm:text-sm font-semibold text-[#4E5D52] hover:bg-[#FAF8F2] hover:text-[#17241A] flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{copy.resetBtn}</span>
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Crop Dropdown */}
          <div>
            <label
              htmlFor="crop-select"
              className="block text-sm sm:text-base font-semibold text-[#17241A] mb-2"
            >
              {copy.cropSelectLabel}
            </label>
            <select
              id="crop-select"
              value={cropId}
              onChange={(e) => {
                onChangeCropId(e.target.value);
                if (errors.crop) setErrors((prev) => ({ ...prev, crop: undefined }));
              }}
              className="w-full min-h-[52px] px-4 py-3 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-base text-[#17241A] font-medium focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
            >
              <option value="">{copy.cropSelectPlaceholder}</option>
              {CROP_OPTIONS.map((crop) => (
                <option key={crop.id} value={crop.id}>
                  {language === "hi" ? `${crop.nameHi}` : `${crop.nameEn}`}
                </option>
              ))}
            </select>
            {errors.crop && (
              <p role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                {errors.crop}
              </p>
            )}
          </div>

          {/* Custom Crop Name if "Other" */}
          {cropId === "other" && (
            <div>
              <label
                htmlFor="custom-crop-input"
                className="block text-sm sm:text-base font-semibold text-[#17241A] mb-2"
              >
                {copy.customCropLabel}
              </label>
              <input
                id="custom-crop-input"
                type="text"
                value={customCropName}
                onChange={(e) => {
                  onChangeCustomCropName(e.target.value);
                  if (errors.customCrop) {
                    setErrors((prev) => ({ ...prev, customCrop: undefined }));
                  }
                }}
                placeholder={copy.customCropPlaceholder}
                className="w-full min-h-[52px] px-4 py-3 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-base text-[#17241A] focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
              />
              {errors.customCrop && (
                <p role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.customCrop}
                </p>
              )}
            </div>
          )}

          {/* Quantity Input */}
          <div>
            <label
              htmlFor="quantity-input"
              className="block text-sm sm:text-base font-semibold text-[#17241A] mb-2"
            >
              {copy.quantityLabel}
            </label>
            <div className="relative">
              <input
                id="quantity-input"
                type="text"
                inputMode="decimal"
                value={quantityQuintals}
                onChange={(e) => {
                  const clean = sanitizeDecimalInput(e.target.value);
                  onChangeQuantity(clean);
                  if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: undefined }));
                }}
                placeholder={copy.quantityPlaceholder}
                className="w-full min-h-[52px] pl-4 pr-24 py-3 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-lg font-semibold font-numeric text-[#17241A] focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#4E5D52] pointer-events-none">
                {copy.quintalUnit}
              </span>
            </div>
            {errors.quantity && (
              <p role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                {errors.quantity}
              </p>
            )}

            {/* Quick Pick Buttons */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs sm:text-sm text-[#4E5D52] mr-1">{copy.quickPickLabel}</span>
              {QUICK_QUANTITIES.map((q) => {
                const active = quantityQuintals === String(q);
                return (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      onChangeQuantity(String(q));
                      if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: undefined }));
                    }}
                    className={`min-h-[44px] px-4 py-1.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer tabular-nums ${
                      active
                        ? "bg-[#14532D] text-white border-[#14532D]"
                        : "bg-white text-[#17241A] border-[#C9C4B5] hover:bg-[#FAF8F2]"
                    }`}
                  >
                    {q}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 pt-5 border-t border-[#E2DFD5] flex flex-col-reverse sm:flex-row gap-3 sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[52px] px-5 py-3 rounded-xl border border-[#C9C4B5] bg-white text-[#17241A] font-semibold text-base flex items-center justify-center gap-2 hover:bg-[#FAF8F2] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span>{copy.backBtn}</span>
          </button>

          <button
            type="submit"
            className="min-h-[52px] px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white font-semibold text-base flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <span>{copy.nextToBuyersBtn}</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </main>
  );
}
