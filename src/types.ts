export type Language = "hi" | "en";

export type StepId = "home" | "crop" | "buyers" | "results";

export interface CropOption {
  id: string;
  nameHi: string;
  nameEn: string;
}

export interface BuyerDraft {
  id: string;
  name: string;
  pricePerQuintal: string;
  transportCost: string;
  commission: string;
}

export interface ComputedBuyer {
  id: string;
  name: string;
  pricePerQuintal: number;
  transportCost: number;
  commission: number;
  totalExpenses: number;
  totalRevenue: number;
  netEarnings: number;
  isWinner: boolean;
  differenceFromBest: number;
}

export interface ComparisonSummary {
  cropName: string;
  quantityQuintals: number;
  buyers: ComputedBuyer[];
  bestNetEarnings: number;
  winners: ComputedBuyer[];
  isTie: boolean;
  advantageOverRunnerUp: number;
  runnerUpName: string | null;
}

export interface AiExplanation {
  whyBest: string;
  expenseImpact: string;
  questionsToAsk: string[];
  disclaimer: string;
}

export interface AiQaMessage {
  id: string;
  question: string;
  answer?: string;
  error?: string;
  loading?: boolean;
}
