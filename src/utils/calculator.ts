import type { BuyerDraft, ComparisonSummary, ComputedBuyer, Language } from "../types";
import { CROP_OPTIONS } from "../data/crops";

export function parseNonNegativeInput(value: string): number {
  if (value.trim() === "") return NaN;
  const num = Number(value);
  return Number.isFinite(num) ? num : NaN;
}

export function sanitizeDecimalInput(raw: string): string {
  // Block negative signs and non-numeric characters except a single dot
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const parts = cleaned.split(".");
  if (parts.length > 2) {
    return `${parts[0]}.${parts.slice(1).join("")}`;
  }
  return cleaned;
}

export function getDisplayCropName(
  cropId: string,
  customCropName: string,
  language: Language
): string {
  if (cropId === "other") {
    const trimmed = customCropName.trim();
    if (trimmed) return trimmed;
    return language === "hi" ? "अन्य फसल" : "Other Crop";
  }
  const found = CROP_OPTIONS.find((c) => c.id === cropId);
  if (!found) return "";
  return language === "hi" ? found.nameHi : found.nameEn;
}

export function formatINR(amount: number): string {
  const isNeg = amount < 0;
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${isNeg ? "-" : ""}₹${formatted}`;
}

export function formatQuintals(qty: number): string {
  return qty.toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(qty) ? 0 : 1,
    maximumFractionDigits: 2,
  });
}

export function computeSingleBuyerPreview(
  buyer: BuyerDraft,
  quantityQuintals: number
): { valid: boolean; totalRevenue: number; totalExpenses: number; netEarnings: number } {
  const price = parseNonNegativeInput(buyer.pricePerQuintal);
  const transport = buyer.transportCost.trim() === "" ? 0 : parseNonNegativeInput(buyer.transportCost);
  const commission = buyer.commission.trim() === "" ? 0 : parseNonNegativeInput(buyer.commission);

  if (
    !Number.isFinite(quantityQuintals) ||
    quantityQuintals <= 0 ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !Number.isFinite(transport) ||
    transport < 0 ||
    !Number.isFinite(commission) ||
    commission < 0
  ) {
    return { valid: false, totalRevenue: 0, totalExpenses: 0, netEarnings: 0 };
  }

  const totalRevenue = Math.round(quantityQuintals * price * 100) / 100;
  const totalExpenses = Math.round((transport + commission) * 100) / 100;
  const netEarnings = Math.round((totalRevenue - totalExpenses) * 100) / 100;

  return { valid: true, totalRevenue, totalExpenses, netEarnings };
}

export function computeComparison(
  cropName: string,
  quantityQuintals: number,
  buyers: BuyerDraft[]
): ComparisonSummary | null {
  if (!cropName.trim() || !Number.isFinite(quantityQuintals) || quantityQuintals <= 0 || buyers.length < 2) {
    return null;
  }

  const computed: ComputedBuyer[] = [];
  for (const b of buyers) {
    const name = b.name.trim();
    const price = parseNonNegativeInput(b.pricePerQuintal);
    const transport = b.transportCost.trim() === "" ? 0 : parseNonNegativeInput(b.transportCost);
    const commission = b.commission.trim() === "" ? 0 : parseNonNegativeInput(b.commission);

    if (
      !name ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isFinite(transport) ||
      transport < 0 ||
      !Number.isFinite(commission) ||
      commission < 0
    ) {
      return null;
    }

    const totalRevenue = Math.round(quantityQuintals * price * 100) / 100;
    const totalExpenses = Math.round((transport + commission) * 100) / 100;
    const netEarnings = Math.round((totalRevenue - totalExpenses) * 100) / 100;

    computed.push({
      id: b.id,
      name,
      pricePerQuintal: price,
      transportCost: transport,
      commission,
      totalExpenses,
      totalRevenue,
      netEarnings,
      isWinner: false,
      differenceFromBest: 0,
    });
  }

  const sorted = [...computed].sort((a, b) => b.netEarnings - a.netEarnings);
  const bestNet = sorted[0].netEarnings;

  const finalBuyers = computed.map((b) => {
    const isWinner = Math.abs(b.netEarnings - bestNet) < 0.01;
    const differenceFromBest = Math.round((bestNet - b.netEarnings) * 100) / 100;
    return {
      ...b,
      isWinner,
      differenceFromBest,
    };
  });

  const winners = finalBuyers.filter((b) => b.isWinner);
  const isTie = winners.length > 1;
  const runnerUp = sorted.find((b) => Math.abs(b.netEarnings - bestNet) >= 0.01);
  const advantageOverRunnerUp = runnerUp
    ? Math.round((bestNet - runnerUp.netEarnings) * 100) / 100
    : 0;

  return {
    cropName,
    quantityQuintals,
    buyers: finalBuyers,
    bestNetEarnings: bestNet,
    winners,
    isTie,
    advantageOverRunnerUp,
    runnerUpName: runnerUp ? runnerUp.name : null,
  };
}
