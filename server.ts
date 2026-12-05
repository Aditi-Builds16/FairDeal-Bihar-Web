import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = "gemini-4-hydrogen";

interface RawBuyerInput {
  id?: string;
  name: string;
  pricePerQuintal: number;
  transportCost: number;
  commission: number;
}

interface ComputedBuyer {
  name: string;
  pricePerQuintal: number;
  transportCost: number;
  commission: number;
  totalRevenue: number;
  netEarnings: number;
}

interface CalculationPayload {
  cropName: string;
  quantityQuintals: number;
  buyers: RawBuyerInput[];
  language: "hi" | "en";
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("MISSING_API_KEY");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function validateAndComputeCalculation(body: unknown): {
  valid: true;
  cropName: string;
  quantityQuintals: number;
  buyers: ComputedBuyer[];
  bestNet: number;
  winners: ComputedBuyer[];
  isTie: boolean;
  difference: number;
  language: "hi" | "en";
} | { valid: false; message: string } {
  if (!body || typeof body !== "object") {
    return { valid: false, message: "Invalid request body." };
  }
  const data = body as Partial<CalculationPayload>;
  const language: "hi" | "en" = data.language === "en" ? "en" : "hi";
  const cropName = typeof data.cropName === "string" ? data.cropName.trim() : "";
  const quantityQuintals = Number(data.quantityQuintals);

  if (!cropName) {
    return { valid: false, message: "Crop name is required." };
  }
  if (!Number.isFinite(quantityQuintals) || quantityQuintals <= 0) {
    return { valid: false, message: "Quantity must be greater than zero." };
  }
  if (!Array.isArray(data.buyers) || data.buyers.length < 2) {
    return { valid: false, message: "At least two buyers are required." };
  }

  const computedBuyers: ComputedBuyer[] = [];
  for (const b of data.buyers) {
    if (!b || typeof b !== "object") {
      return { valid: false, message: "Invalid buyer entry." };
    }
    const name = typeof b.name === "string" ? b.name.trim() : "";
    const pricePerQuintal = Number(b.pricePerQuintal);
    const transportCost = Number(b.transportCost);
    const commission = Number(b.commission);

    if (!name) {
      return { valid: false, message: "Every buyer must have a name." };
    }
    if (!Number.isFinite(pricePerQuintal) || pricePerQuintal <= 0) {
      return { valid: false, message: "Buyer price per quintal must be greater than zero." };
    }
    if (!Number.isFinite(transportCost) || transportCost < 0) {
      return { valid: false, message: "Transportation cost cannot be negative." };
    }
    if (!Number.isFinite(commission) || commission < 0) {
      return { valid: false, message: "Commission cannot be negative." };
    }

    const totalRevenue = Math.round(quantityQuintals * pricePerQuintal * 100) / 100;
    const netEarnings = Math.round((totalRevenue - transportCost - commission) * 100) / 100;

    computedBuyers.push({
      name,
      pricePerQuintal,
      transportCost,
      commission,
      totalRevenue,
      netEarnings,
    });
  }

  const sorted = [...computedBuyers].sort((a, b) => b.netEarnings - a.netEarnings);
  const bestNet = sorted[0].netEarnings;
  const winners = sorted.filter((b) => Math.abs(b.netEarnings - bestNet) < 0.01);
  const isTie = winners.length > 1;
  const runnerUp = sorted.find((b) => Math.abs(b.netEarnings - bestNet) >= 0.01);
  const difference = runnerUp ? Math.round((bestNet - runnerUp.netEarnings) * 100) / 100 : 0;

  return {
    valid: true,
    cropName,
    quantityQuintals,
    buyers: computedBuyers,
    bestNet,
    winners,
    isTie,
    difference,
    language,
  };
}

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

function buildCalculationContext(calc: {
  cropName: string;
  quantityQuintals: number;
  buyers: ComputedBuyer[];
  bestNet: number;
  winners: ComputedBuyer[];
  isTie: boolean;
  difference: number;
}): string {
  const buyerLines = calc.buyers
    .map(
      (b, idx) =>
        `Buyer ${idx + 1} (${b.name}): Price/Quintal = ${formatINR(b.pricePerQuintal)}, Total Gross Revenue = ${formatINR(b.totalRevenue)}, Transport Cost = ${formatINR(b.transportCost)}, Commission = ${formatINR(b.commission)}, Final Net Earnings = ${formatINR(b.netEarnings)}`
    )
    .join("\n");

  const outcomeLine = calc.isTie
    ? `Outcome: TIE between ${calc.winners.map((w) => w.name).join(" and ")} at ${formatINR(calc.bestNet)} Net Earnings.`
    : `Outcome: ${calc.winners[0].name} offers the highest Net Earnings (${formatINR(calc.bestNet)}), which is ${formatINR(calc.difference)} more than the next option.`;

  return `Crop: ${calc.cropName}
Quantity: ${calc.quantityQuintals} quintals
${buyerLines}
${outcomeLine}`;
}

function mapGeminiError(error: unknown, language: "hi" | "en"): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  if (raw === "MISSING_API_KEY") {
    return {
      status: 503,
      message:
        language === "hi"
          ? "AI सहायक अभी उपलब्ध नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY जाँचें।"
          : "AI assistant is not configured. Please check GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (raw.includes("403") || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return {
      status: 502,
      message:
        language === "hi"
          ? "Gemini API कुंजी मान्य नहीं है। कृपया Settings > Secrets में API कुंजी जाँचें।"
          : "The Gemini API key appears invalid or lacks permission. Please verify it in Settings > Secrets.",
    };
  }
  if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message:
        language === "hi"
          ? "अभी बहुत अधिक अनुरोध आ रहे हैं। कृपया कुछ सेकंड बाद फिर से प्रयास करें।"
          : "Rate limit reached. Please wait a few seconds and try again.",
    };
  }
  return {
    status: 502,
    message:
      language === "hi"
        ? "AI से जवाब लाने में दिक्कत हुई। कृपया फिर से प्रयास करें।"
        : "Unable to get an AI response right now. Please try again.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/explain", async (req, res) => {
    const parsed = validateAndComputeCalculation(req.body);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.message });
      return;
    }

    const { language } = parsed;
    const context = buildCalculationContext(parsed);

    const systemInstruction =
      language === "hi"
        ? `आप "FairDeal Bihar" के एक सरल और भरोसेमंद कृषि सलाहकार हैं जो बिहार के किसानों को उनकी फसल बेचने का हिसाब आसान हिंदी में समझाते हैं।
कड़े नियम:
1. केवल दिए गए हिसाब के अंकों का ही उपयोग करें। कोई नया भाव, मंडी रेट या मनगढ़ंत आंकड़ा बिल्कुल न जोड़ें।
2. कभी यह दावा न करें कि ये ताज़ा या सरकारी मंडी भाव हैं—यह केवल किसान द्वारा डाले गए खरीदारों के भाव हैं।
3. "कुल बिक्री" (Gross Revenue) और "शुद्ध मुनाफा" (Net Earnings) में साफ़ अंतर रखें।
4. आसान, रोज़मर्रा की बोलचाल की हिंदी लिखें (कठिन तकनीकी शब्द न लिखें)।
5. सटीक और संक्षिप्त लिखें ताकि किसान मोबाइल पर आसानी से पढ़ सकें।`
        : `You are a simple, trustworthy agricultural advisor for "FairDeal Bihar" helping farmers in Bihar understand their crop sale calculation.
Strict Rules:
1. Use ONLY the exact numbers provided in the calculation summary. Never invent prices, offers, or mandi rates.
2. Never claim that buyer prices are live or verified market rates; treat them strictly as user-entered offers.
3. Clearly distinguish Gross Revenue from Net Earnings.
4. Use plain, simple everyday English without financial jargon.
5. Keep explanations concise and easy to read on a mobile screen.`;

    const prompt =
      language === "hi"
        ? `नीचे दिए गए फसल बेचने के हिसाब को सरल हिंदी में समझाएं:

${context}

बताएं:
1. whyBest: कौन सा खरीदार ज़्यादा शुद्ध मुनाफा दे रहा है (या बराबरी क्यों है) और क्यों।
2. expenseImpact: ढुलाई और कमीशन के खर्च ने कुल बिक्री में से कितना पैसा कम किया और इसका क्या असर पड़ा।
3. questionsToAsk: फसल बेचने से पहले किसान को खरीदारों से कौन से 3 ज़रूरी सवाल पूछने चाहिए (जैसे तौल, नमी की कटौती, और तुरंत भुगतान)।
4. disclaimer: एक छोटा वाक्य कि यह विश्लेषण केवल आपके द्वारा डाले गए भाव पर आधारित है, लाइव मंडी भाव नहीं है।`
        : `Explain this crop sale calculation in simple, plain English:

${context}

Provide:
1. whyBest: Why the winning buyer offers higher net earnings (or why buyers are tied).
2. expenseImpact: How transportation cost and commission affected the gross revenue and final take-home amount.
3. questionsToAsk: 3 practical questions the farmer should ask buyers before finalizing the sale (such as weighing accuracy, moisture deductions, and payment timing).
4. disclaimer: A short note that this explanation is based only on the user-entered numbers and not live market prices.`;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              whyBest: { type: Type.STRING },
              expenseImpact: { type: Type.STRING },
              questionsToAsk: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              disclaimer: { type: Type.STRING },
            },
            required: ["whyBest", "expenseImpact", "questionsToAsk", "disclaimer"],
          },
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        throw new Error("EMPTY_RESPONSE");
      }
      const explanation = JSON.parse(rawText);
      res.json(explanation);
    } catch (error) {
      console.error("Gemini /api/explain error:", error);
      const mapped = mapGeminiError(error, language);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post("/api/ask", async (req, res) => {
    const body = req.body as {
      calculation?: unknown;
      question?: unknown;
      language?: unknown;
    };

    const parsed = validateAndComputeCalculation(body?.calculation);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.message });
      return;
    }

    const language: "hi" | "en" = body?.language === "en" ? "en" : parsed.language;
    const question = typeof body?.question === "string" ? body.question.trim() : "";

    if (!question || question.length > 500) {
      res.status(400).json({
        error:
          language === "hi"
            ? "कृपया अपना सवाल सही से लिखें (अधिकतम 500 अक्षर)।"
            : "Please enter a valid question (max 500 characters).",
      });
      return;
    }

    const context = buildCalculationContext(parsed);

    const systemInstruction =
      language === "hi"
        ? `आप "FairDeal Bihar" के कृषि सलाहकार हैं। किसान के सवाल का जवाब केवल नीचे दिए गए हिसाब और फसल बेचने की व्यावहारिक समझ के आधार पर सरल हिंदी में दें।
नियम:
- कोई नया भाव या मनगढ़ंत आंकड़ा न बनाएं।
- कभी न कहें कि ये लाइव मंडी भाव हैं।
- कुल बिक्री और शुद्ध मुनाफे को अलग-अलग साफ़ बताएं।
- 3 से 5 छोटे वाक्यों में साफ़ और विनम्र जवाब दें।`
        : `You are the "FairDeal Bihar" farm advisor. Answer the farmer's question in simple English strictly using the calculation provided below and practical crop-selling advice.
Rules:
- Never invent prices or market rates.
- Never claim rates are live or verified.
- Keep Gross Revenue and Net Earnings clearly distinct.
- Answer concisely in 3 to 5 short sentences.`;

    const prompt = `${context}

Farmer's Question: ${question}`;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction,
        },
      });

      const answer = (response.text ?? "").trim();
      if (!answer) {
        throw new Error("EMPTY_RESPONSE");
      }
      res.json({ answer });
    } catch (error) {
      console.error("Gemini /api/ask error:", error);
      const mapped = mapGeminiError(error, language);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  const isProd =
    process.env.NODE_ENV === "production" ||
    process.env.npm_lifecycle_event === "start";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FairDeal Bihar server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
