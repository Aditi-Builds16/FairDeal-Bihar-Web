import type { BuyerDraft, CropOption, Language } from "../types";

export const CROP_OPTIONS: CropOption[] = [
  { id: "paddy", nameHi: "धान (चावल)", nameEn: "Paddy (Rice)" },
  { id: "wheat", nameHi: "गेहूँ", nameEn: "Wheat" },
  { id: "maize", nameHi: "मक्का", nameEn: "Maize (Corn)" },
  { id: "masoor", nameHi: "मसूर दाल", nameEn: "Masoor Lentil" },
  { id: "gram", nameHi: "चना", nameEn: "Gram (Chickpea)" },
  { id: "arhar", nameHi: "अरहर (तूर)", nameEn: "Arhar (Pigeon Pea)" },
  { id: "mustard", nameHi: "सरसों", nameEn: "Mustard" },
  { id: "potato", nameHi: "आलू", nameEn: "Potato" },
  { id: "onion", nameHi: "प्याज", nameEn: "Onion" },
  { id: "makhana", nameHi: "मखाना", nameEn: "Makhana (Fox Nut)" },
  { id: "other", nameHi: "अन्य फसल", nameEn: "Other Crop" },
];

export const QUICK_QUANTITIES = [10, 20, 30, 50];

export function createEmptyBuyer(index: number, language: Language): BuyerDraft {
  return {
    id: `buyer-${Date.now()}-${index}`,
    name: "",
    pricePerQuintal: "",
    transportCost: "0",
    commission: "0",
  };
}

export function getSampleScenario(language: Language): {
  cropId: string;
  customCropName: string;
  quantityQuintals: string;
  buyers: BuyerDraft[];
} {
  return {
    cropId: "paddy",
    customCropName: "",
    quantityQuintals: "30",
    buyers: [
      {
        id: "sample-buyer-1",
        name: language === "hi" ? "गाँव के व्यापारी (रमेश जी)" : "Local Village Trader (Ramesh)",
        pricePerQuintal: "2180",
        transportCost: "0",
        commission: "0",
      },
      {
        id: "sample-buyer-2",
        name: language === "hi" ? "मंडी आढ़ती (मुख्य बाज़ार)" : "Mandi Agent (Main Market)",
        pricePerQuintal: "2260",
        transportCost: "2400",
        commission: "1350",
      },
    ],
  };
}
