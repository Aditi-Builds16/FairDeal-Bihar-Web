import { Award, Edit3, Info, RotateCcw, Scale, Wheat } from "lucide-react";
import type { ComparisonSummary, Language } from "../types";
import { formatINR, formatQuintals } from "../utils/calculator";
import { t } from "../i18n/translations";
import { ComparisonChart } from "./ComparisonChart";
import { AiAdvisorPanel } from "./AiAdvisorPanel";

interface ResultsStepProps {
  language: Language;
  summary: ComparisonSummary;
  onEditBuyers: () => void;
  onEditCrop: () => void;
  onRequestReset: () => void;
}

export function ResultsStep({
  language,
  summary,
  onEditBuyers,
  onEditCrop,
  onRequestReset,
}: ResultsStepProps) {
  const copy = t(language);

  const deterministicExplanation = (() => {
    if (language === "hi") {
      if (summary.isTie) {
        const names = summary.winners.map((w) => w.name).join(" और ");
        return `${formatQuintals(summary.quantityQuintals)} क्विंटल ${summary.cropName} बेचने पर ${names} दोनों से बराबर ${formatINR(
          summary.bestNetEarnings
        )} शुद्ध मुनाफा मिल रहा है। ढुलाई और कमीशन के अलावा आप समय पर भुगतान और सही तौल को देखकर फैसला ले सकते हैं।`;
      }
      const winner = summary.winners[0];
      return `${formatQuintals(summary.quantityQuintals)} क्विंटल ${summary.cropName} बेचने पर "${
        winner.name
      }" के पास सबसे ज़्यादा ${formatINR(
        winner.netEarnings
      )} शुद्ध मुनाफा मिल रहा है। इनकी कुल बिक्री ${formatINR(
        winner.totalRevenue
      )} है, जिसमें से ${formatINR(winner.totalExpenses)} (ढुलाई + कमीशन) घटने के बाद यह राशि आपके हाथ में बचेगी${
        summary.runnerUpName
          ? `, जो ${summary.runnerUpName} से ${formatINR(summary.advantageOverRunnerUp)} अधिक है।`
          : "।"
      }`;
    }

    if (summary.isTie) {
      const names = summary.winners.map((w) => w.name).join(" and ");
      return `For ${formatQuintals(summary.quantityQuintals)} quintals of ${
        summary.cropName
      }, ${names} yield an identical net profit of ${formatINR(
        summary.bestNetEarnings
      )} after all transport and commission expenses.`;
    }
    const winner = summary.winners[0];
    return `For ${formatQuintals(summary.quantityQuintals)} quintals of ${
      summary.cropName
    }, "${winner.name}" leaves the highest net earnings at ${formatINR(
      winner.netEarnings
    )}. Out of ${formatINR(winner.totalRevenue)} in gross revenue, ${formatINR(
      winner.totalExpenses
    )} goes toward transport and commission${
      summary.runnerUpName
        ? `, giving you ${formatINR(summary.advantageOverRunnerUp)} more than ${summary.runnerUpName}.`
        : "."
    }`;
  })();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Summary Header & Top Banner */}
      <section className="bg-[#14361C] text-[#FAF8F2] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Wheat className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-[#CDE4D2]">{copy.cropSummaryLabel}</p>
              <h1 className="text-lg sm:text-2xl font-bold">
                {summary.cropName} · {formatQuintals(summary.quantityQuintals)} {copy.quintalUnit}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestReset}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold text-white flex items-center gap-2 self-start sm:self-center cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{copy.resetBtn}</span>
          </button>
        </div>

        <div className="mt-5">
          {summary.isTie ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#A7F3D0] text-sm font-semibold mb-1">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.tiedChoiceTag}</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-bold">{copy.tieBannerTitle}</h2>
                <p className="mt-1 text-sm sm:text-base text-[#E2DFD5]">
                  {copy.tieBannerDesc}{" "}
                  <strong>{summary.winners.map((w) => w.name).join(" · ")}</strong>
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p className="text-xs sm:text-sm text-[#CDE4D2]">{copy.finalNetShort}</p>
                <p className="font-numeric text-3xl sm:text-4xl font-bold text-white">
                  {formatINR(summary.bestNetEarnings)}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#A7F3D0] text-sm font-semibold mb-1">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.winnerBannerTitle}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">{summary.winners[0].name}</h2>
                {summary.advantageOverRunnerUp > 0 && (
                  <p className="mt-1.5 text-sm sm:text-base text-[#CDE4D2]">
                    <strong className="font-numeric text-white">
                      +{formatINR(summary.advantageOverRunnerUp)}
                    </strong>{" "}
                    {copy.winnerAdvantageText}
                  </p>
                )}
              </div>
              <div className="sm:text-right shrink-0">
                <p className="text-xs sm:text-sm text-[#CDE4D2]">{copy.highestNetBadge}</p>
                <p className="font-numeric text-3xl sm:text-4xl font-bold text-white">
                  {formatINR(summary.bestNetEarnings)}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Gross vs Net Clarification */}
      <div className="bg-[#FFFBEB] border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base text-amber-950">
        <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p>{copy.grossVsNetReminder}</p>
      </div>

      {/* Buyer Breakdown Cards */}
      <section aria-label={copy.resultsPageTitle}>
        <div
          className={`grid grid-cols-1 gap-5 ${
            summary.buyers.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {summary.buyers.map((buyer) => (
            <article
              key={buyer.id}
              className={`bg-white rounded-2xl border p-5 sm:p-6 flex flex-col justify-between ${
                buyer.isWinner
                  ? "border-[#14532D] ring-2 ring-[#14532D]/15"
                  : "border-[#E2DFD5]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-4 border-b border-[#E2DFD5]">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#14361C]">{buyer.name}</h3>
                    <p className="text-xs sm:text-sm text-[#4E5D52] mt-0.5">
                      {copy.ratePerQuintalShort}:{" "}
                      <span className="font-numeric font-semibold text-[#17241A]">
                        {formatINR(buyer.pricePerQuintal)}
                      </span>
                    </p>
                  </div>

                  {buyer.isWinner ? (
                    <span className="text-xs sm:text-sm font-bold text-[#14532D] flex items-center gap-1 shrink-0">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>{summary.isTie ? copy.tiedChoiceTag : copy.bestChoiceTag}</span>
                    </span>
                  ) : (
                    <span className="text-xs sm:text-sm font-semibold text-amber-800 font-numeric shrink-0">
                      {copy.lessByPrefix} -{formatINR(buyer.differenceFromBest)}
                    </span>
                  )}
                </div>

                <dl className="mt-4 space-y-3 text-sm sm:text-base">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#4E5D52]">{copy.totalRevenueShort}</dt>
                    <dd className="font-numeric font-semibold text-[#17241A]">
                      {formatINR(buyer.totalRevenue)}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#4E5D52]">{copy.transportShort}</dt>
                    <dd className="font-numeric font-medium text-amber-800">
                      - {formatINR(buyer.transportCost)}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#4E5D52]">{copy.commissionShort}</dt>
                    <dd className="font-numeric font-medium text-amber-800">
                      - {formatINR(buyer.commission)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E2DFD5] flex items-baseline justify-between gap-2">
                <span className="text-sm sm:text-base font-bold text-[#14361C]">
                  {copy.finalNetShort}
                </span>
                <span
                  className={`font-numeric text-2xl font-bold ${
                    buyer.netEarnings < 0 ? "text-red-700" : "text-[#14532D]"
                  }`}
                >
                  {formatINR(buyer.netEarnings)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Visual Comparison Chart */}
      <ComparisonChart language={language} buyers={summary.buyers} />

      {/* Deterministic Plain Language Summary */}
      <section className="bg-white rounded-2xl border border-[#E2DFD5] p-5 sm:p-7">
        <h2 className="text-lg sm:text-xl font-bold text-[#14361C] mb-2">
          {copy.simpleSummaryTitle}
        </h2>
        <p className="text-base text-[#17241A] leading-relaxed">{deterministicExplanation}</p>
      </section>

      {/* Gemini AI Assistant */}
      <AiAdvisorPanel language={language} summary={summary} />

      {/* Action Footer */}
      <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:justify-between">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onEditBuyers}
            className="min-h-[52px] px-5 py-3 rounded-xl border border-[#14532D] bg-white text-[#14361C] font-semibold text-base flex items-center justify-center gap-2 hover:bg-[#FAF8F2] cursor-pointer"
          >
            <Edit3 className="w-5 h-5" aria-hidden="true" />
            <span>{copy.editBuyersBtn}</span>
          </button>

          <button
            type="button"
            onClick={onEditCrop}
            className="min-h-[52px] px-5 py-3 rounded-xl border border-[#C9C4B5] bg-white text-[#17241A] font-semibold text-base flex items-center justify-center gap-2 hover:bg-[#FAF8F2] cursor-pointer"
          >
            <Edit3 className="w-5 h-5" aria-hidden="true" />
            <span>{copy.editCropBtn}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onRequestReset}
          className="min-h-[52px] px-5 py-3 rounded-xl border border-red-200 bg-red-50 text-red-800 font-semibold text-base flex items-center justify-center gap-2 hover:bg-red-100 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" aria-hidden="true" />
          <span>{copy.resetBtn}</span>
        </button>
      </div>
    </main>
  );
}
