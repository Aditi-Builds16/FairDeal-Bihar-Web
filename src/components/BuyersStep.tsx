import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  RotateCcw,
  Trash2,
  Users,
  Award,
  Scale,
} from "lucide-react";
import type { BuyerDraft, Language } from "../types";
import {
  computeComparison,
  computeSingleBuyerPreview,
  formatINR,
  formatQuintals,
  parseNonNegativeInput,
  sanitizeDecimalInput,
} from "../utils/calculator";
import { t } from "../i18n/translations";

interface BuyersStepProps {
  language: Language;
  cropName: string;
  quantityQuintals: number;
  buyers: BuyerDraft[];
  onChangeBuyer: (id: string, field: keyof Omit<BuyerDraft, "id">, value: string) => void;
  onAddBuyer: () => void;
  onRemoveBuyer: (id: string) => void;
  onBack: () => void;
  onNext: () => void;
  onRequestReset: () => void;
}

interface BuyerFieldErrors {
  name?: string;
  pricePerQuintal?: string;
  transportCost?: string;
  commission?: string;
}

export function BuyersStep({
  language,
  cropName,
  quantityQuintals,
  buyers,
  onChangeBuyer,
  onAddBuyer,
  onRemoveBuyer,
  onBack,
  onNext,
  onRequestReset,
}: BuyersStepProps) {
  const copy = t(language);
  const [errorsByBuyer, setErrorsByBuyer] = useState<Record<string, BuyerFieldErrors>>({});

  const liveSummary = computeComparison(cropName, quantityQuintals, buyers);

  function clearFieldError(buyerId: string, field: keyof BuyerFieldErrors) {
    setErrorsByBuyer((prev) => {
      const current = prev[buyerId];
      if (!current || !current[field]) return prev;
      return {
        ...prev,
        [buyerId]: { ...current, [field]: undefined },
      };
    });
  }

  function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, BuyerFieldErrors> = {};
    let hasError = false;

    for (const buyer of buyers) {
      const bErrors: BuyerFieldErrors = {};
      if (!buyer.name.trim()) {
        bErrors.name = copy.errBuyerName;
        hasError = true;
      }

      const price = parseNonNegativeInput(buyer.pricePerQuintal);
      if (!Number.isFinite(price) || price <= 0) {
        bErrors.pricePerQuintal = copy.errBuyerPrice;
        hasError = true;
      }

      const transport =
        buyer.transportCost.trim() === "" ? 0 : parseNonNegativeInput(buyer.transportCost);
      if (!Number.isFinite(transport) || transport < 0) {
        bErrors.transportCost = copy.errNegativeValue;
        hasError = true;
      }

      const commission =
        buyer.commission.trim() === "" ? 0 : parseNonNegativeInput(buyer.commission);
      if (!Number.isFinite(commission) || commission < 0) {
        bErrors.commission = copy.errNegativeValue;
        hasError = true;
      }

      if (Object.keys(bErrors).length > 0) {
        nextErrors[buyer.id] = bErrors;
      }
    }

    setErrorsByBuyer(nextErrors);
    if (!hasError) {
      onNext();
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <form onSubmit={handleContinue} noValidate className="space-y-6">
        {/* Header Bar */}
        <div className="bg-white rounded-2xl border border-[#E2DFD5] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EDF5EF] text-[#14532D] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#1B6B32]">
                {cropName} · {formatQuintals(quantityQuintals)} {copy.quintalUnit}
              </p>
              <h1 className="text-xl sm:text-2xl font-bold text-[#14361C]">
                {copy.buyersPageTitle}
              </h1>
              <p className="text-sm text-[#4E5D52] mt-0.5">{copy.buyersPageDesc}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestReset}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E2DFD5] text-xs sm:text-sm font-semibold text-[#4E5D52] hover:bg-[#FAF8F2] hover:text-[#17241A] flex items-center gap-1.5 self-start sm:self-center shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{copy.resetBtn}</span>
          </button>
        </div>

        {/* Buyer Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {buyers.map((buyer, index) => {
            const preview = computeSingleBuyerPreview(buyer, quantityQuintals);
            const bErr = errorsByBuyer[buyer.id] || {};
            const liveMatched = liveSummary?.buyers.find((b) => b.id === buyer.id);
            const isLiveWinner = Boolean(liveSummary && liveMatched?.isWinner);

            return (
              <section
                key={buyer.id}
                aria-label={`${copy.buyerHeading} ${index + 1}`}
                className={`bg-white rounded-2xl border p-5 sm:p-6 transition-colors ${
                  isLiveWinner
                    ? "border-[#1B6B32] ring-1 ring-[#1B6B32]/20"
                    : "border-[#E2DFD5]"
                }`}
              >
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2DFD5]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#14532D] text-white text-sm font-bold flex items-center justify-center tabular-nums shrink-0">
                      {index + 1}
                    </span>
                    <h2 className="text-lg font-bold text-[#14361C]">
                      {copy.buyerHeading} {index + 1}
                    </h2>
                    {isLiveWinner && liveSummary && (
                      <span className="text-xs font-semibold text-[#1B6B32] flex items-center gap-1">
                        <Award className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {liveSummary.isTie ? copy.tiedChoiceTag : copy.bestChoiceTag}
                        </span>
                      </span>
                    )}
                  </div>

                  {buyers.length > 2 && (
                    <button
                      type="button"
                      onClick={() => onRemoveBuyer(buyer.id)}
                      className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-red-700 hover:bg-red-50 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.removeBuyerBtn}</span>
                    </button>
                  )}
                </div>

                <div className="mt-5 space-y-4">
                  {/* Buyer Name */}
                  <div>
                    <label
                      htmlFor={`buyer-name-${buyer.id}`}
                      className="block text-sm font-semibold text-[#17241A] mb-1.5"
                    >
                      {copy.buyerNameLabel}
                    </label>
                    <input
                      id={`buyer-name-${buyer.id}`}
                      type="text"
                      value={buyer.name}
                      onChange={(e) => {
                        onChangeBuyer(buyer.id, "name", e.target.value);
                        clearFieldError(buyer.id, "name");
                      }}
                      placeholder={copy.buyerNamePlaceholder}
                      className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-base text-[#17241A] focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
                    />
                    {bErr.name && (
                      <p role="alert" className="mt-1 text-xs sm:text-sm font-medium text-red-700">
                        {bErr.name}
                      </p>
                    )}
                  </div>

                  {/* Price per Quintal */}
                  <div>
                    <label
                      htmlFor={`buyer-price-${buyer.id}`}
                      className="block text-sm font-semibold text-[#17241A] mb-1.5"
                    >
                      {copy.pricePerQuintalLabel}
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-semibold text-[#4E5D52] pointer-events-none">
                        ₹
                      </span>
                      <input
                        id={`buyer-price-${buyer.id}`}
                        type="text"
                        inputMode="decimal"
                        value={buyer.pricePerQuintal}
                        onChange={(e) => {
                          onChangeBuyer(
                            buyer.id,
                            "pricePerQuintal",
                            sanitizeDecimalInput(e.target.value)
                          );
                          clearFieldError(buyer.id, "pricePerQuintal");
                        }}
                        placeholder={copy.pricePlaceholder}
                        className="w-full min-h-[48px] pl-9 pr-4 py-2.5 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-base font-semibold font-numeric text-[#17241A] focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
                      />
                    </div>
                    {bErr.pricePerQuintal && (
                      <p role="alert" className="mt-1 text-xs sm:text-sm font-medium text-red-700">
                        {bErr.pricePerQuintal}
                      </p>
                    )}
                  </div>

                  {/* Transport & Commission */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`buyer-transport-${buyer.id}`}
                        className="block text-sm font-semibold text-[#17241A] mb-1.5"
                      >
                        {copy.transportLabel}
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-semibold text-[#4E5D52] pointer-events-none">
                          ₹
                        </span>
                        <input
                          id={`buyer-transport-${buyer.id}`}
                          type="text"
                          inputMode="decimal"
                          value={buyer.transportCost}
                          onChange={(e) => {
                            onChangeBuyer(
                              buyer.id,
                              "transportCost",
                              sanitizeDecimalInput(e.target.value)
                            );
                            clearFieldError(buyer.id, "transportCost");
                          }}
                          placeholder="0"
                          className="w-full min-h-[48px] pl-8 pr-3 py-2.5 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-base font-semibold font-numeric text-[#17241A] focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
                        />
                      </div>
                      {bErr.transportCost && (
                        <p role="alert" className="mt-1 text-xs text-red-700">
                          {bErr.transportCost}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`buyer-commission-${buyer.id}`}
                        className="block text-sm font-semibold text-[#17241A] mb-1.5"
                      >
                        {copy.commissionLabel}
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-semibold text-[#4E5D52] pointer-events-none">
                          ₹
                        </span>
                        <input
                          id={`buyer-commission-${buyer.id}`}
                          type="text"
                          inputMode="decimal"
                          value={buyer.commission}
                          onChange={(e) => {
                            onChangeBuyer(
                              buyer.id,
                              "commission",
                              sanitizeDecimalInput(e.target.value)
                            );
                            clearFieldError(buyer.id, "commission");
                          }}
                          placeholder="0"
                          className="w-full min-h-[48px] pl-8 pr-3 py-2.5 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-base font-semibold font-numeric text-[#17241A] focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
                        />
                      </div>
                      {bErr.commission && (
                        <p role="alert" className="mt-1 text-xs text-red-700">
                          {bErr.commission}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Live Calculation Preview */}
                <div className="mt-5 pt-4 border-t border-[#E2DFD5] space-y-2">
                  <div className="flex items-center justify-between text-sm text-[#4E5D52]">
                    <span>{copy.grossRevenueLabel}</span>
                    <span className="font-numeric font-semibold text-[#17241A]">
                      {preview.valid ? formatINR(preview.totalRevenue) : "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-[#4E5D52]">
                    <span>{copy.expenseHint}</span>
                    <span className="font-numeric font-medium text-amber-800">
                      {preview.valid ? `- ${formatINR(preview.totalExpenses)}` : "—"}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-dashed border-[#E2DFD5] flex items-center justify-between">
                    <span className="text-sm sm:text-base font-bold text-[#14361C]">
                      {copy.netEarningsLabel}
                    </span>
                    <span
                      className={`font-numeric text-lg sm:text-xl font-bold ${
                        preview.valid && preview.netEarnings < 0
                          ? "text-red-700"
                          : "text-[#14532D]"
                      }`}
                    >
                      {preview.valid ? formatINR(preview.netEarnings) : "—"}
                    </span>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Add Buyer & Live Leader Strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {buyers.length < 5 ? (
            <button
              type="button"
              onClick={onAddBuyer}
              className="min-h-[48px] px-5 py-2.5 rounded-xl border border-dashed border-[#1B6B32] bg-white text-[#14532D] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-[#EDF5EF] cursor-pointer"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span>{copy.addBuyerBtn}</span>
            </button>
          ) : (
            <div />
          )}

          {liveSummary && (
            <div className="px-4 py-3 rounded-xl bg-[#EDF5EF] border border-[#C8DFCE] text-[#14361C] text-sm font-medium flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#14532D] shrink-0" aria-hidden="true" />
              <span>
                {liveSummary.isTie ? (
                  copy.liveTieMessage
                ) : (
                  <>
                    {copy.liveLeaderPrefix}{" "}
                    <strong className="font-bold">{liveSummary.winners[0].name}</strong> (
                    <span className="font-numeric font-bold">
                      {formatINR(liveSummary.bestNetEarnings)}
                    </span>
                    )
                  </>
                )}
              </span>
            </div>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#4E5D52]">{copy.formulaNote}</p>

        {/* Bottom Action Buttons */}
        <div className="pt-2 flex flex-col-reverse sm:flex-row gap-3 sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[52px] px-5 py-3 rounded-xl border border-[#C9C4B5] bg-white text-[#17241A] font-semibold text-base flex items-center justify-center gap-2 hover:bg-[#FAF8F2] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span>{copy.backToCropBtn}</span>
          </button>

          <button
            type="submit"
            className="min-h-[52px] px-7 py-3 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white font-semibold text-base flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <span>{copy.viewResultsBtn}</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </main>
  );
}
