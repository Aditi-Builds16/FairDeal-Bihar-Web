import type { ComputedBuyer, Language } from "../types";
import { formatINR } from "../utils/calculator";
import { t } from "../i18n/translations";

interface ComparisonChartProps {
  language: Language;
  buyers: ComputedBuyer[];
}

export function ComparisonChart({ language, buyers }: ComparisonChartProps) {
  const copy = t(language);
  const maxRevenue = Math.max(1, ...buyers.map((b) => Math.max(b.totalRevenue, b.netEarnings)));

  return (
    <section
      aria-labelledby="chart-heading"
      className="bg-white rounded-2xl border border-[#E2DFD5] p-5 sm:p-7"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h2 id="chart-heading" className="text-lg sm:text-xl font-bold text-[#14361C]">
          {copy.chartTitle}
        </h2>
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#4E5D52]">
          <span className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-xs bg-[#1B6B32] inline-block" aria-hidden="true" />
            <span>{copy.chartLegendNet}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-xs bg-[#D97706] inline-block" aria-hidden="true" />
            <span>{copy.chartLegendExpenses}</span>
          </span>
        </div>
      </div>

      <div className="space-y-5">
        {buyers.map((buyer) => {
          const netSafe = Math.max(0, buyer.netEarnings);
          const netPct = Math.min(100, (netSafe / maxRevenue) * 100);
          const expensePct = Math.min(100 - netPct, (buyer.totalExpenses / maxRevenue) * 100);

          return (
            <div key={buyer.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm sm:text-base">
                <span className="font-bold text-[#17241A]">{buyer.name}</span>
                <div className="flex items-baseline gap-3 text-xs sm:text-sm">
                  <span className="text-[#4E5D52]">
                    {copy.totalRevenueShort}:{" "}
                    <strong className="font-numeric text-[#17241A]">
                      {formatINR(buyer.totalRevenue)}
                    </strong>
                  </span>
                  <span className="text-[#14532D] font-bold">
                    {copy.finalNetShort}:{" "}
                    <span className="font-numeric">{formatINR(buyer.netEarnings)}</span>
                  </span>
                </div>
              </div>

              <div
                className="w-full h-8 bg-[#F2EFE6] rounded-lg overflow-hidden flex border border-[#E2DFD5]"
                role="img"
                aria-label={`${buyer.name}: ${copy.finalNetShort} ${formatINR(
                  buyer.netEarnings
                )}, ${copy.expenseHint} ${formatINR(buyer.totalExpenses)}`}
              >
                {netPct > 0 && (
                  <div
                    style={{ width: `${netPct}%` }}
                    className="h-full bg-[#1B6B32] transition-all duration-300"
                    title={`${copy.chartLegendNet}: ${formatINR(buyer.netEarnings)}`}
                  />
                )}
                {expensePct > 0 && (
                  <div
                    style={{ width: `${expensePct}%` }}
                    className="h-full bg-[#D97706] transition-all duration-300"
                    title={`${copy.chartLegendExpenses}: ${formatINR(buyer.totalExpenses)}`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
