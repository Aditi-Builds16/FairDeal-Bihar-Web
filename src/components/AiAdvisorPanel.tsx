import { useEffect, useRef, useState } from "react";
import { HelpCircle, MessageSquare, RefreshCw, Send, Sparkles, AlertCircle } from "lucide-react";
import type { AiExplanation, AiQaMessage, ComparisonSummary, Language } from "../types";
import { t } from "../i18n/translations";

interface AiAdvisorPanelProps {
  language: Language;
  summary: ComparisonSummary;
}

export function AiAdvisorPanel({ language, summary }: AiAdvisorPanelProps) {
  const copy = t(language);
  const [explanation, setExplanation] = useState<AiExplanation | null>(null);
  const [loadingExplain, setLoadingExplain] = useState(false);
  const [explainError, setExplainError] = useState<string | null>(null);

  const [questionInput, setQuestionInput] = useState("");
  const [qaMessages, setQaMessages] = useState<AiQaMessage[]>([]);

  const signature = JSON.stringify({
    cropName: summary.cropName,
    quantityQuintals: summary.quantityQuintals,
    buyers: summary.buyers.map((b) => ({
      name: b.name,
      pricePerQuintal: b.pricePerQuintal,
      transportCost: b.transportCost,
      commission: b.commission,
    })),
    language,
  });

  const lastFetchedSignature = useRef<string>("");

  function buildPayload() {
    return {
      cropName: summary.cropName,
      quantityQuintals: summary.quantityQuintals,
      buyers: summary.buyers.map((b) => ({
        name: b.name,
        pricePerQuintal: b.pricePerQuintal,
        transportCost: b.transportCost,
        commission: b.commission,
      })),
      language,
    };
  }

  async function fetchExplanation(force = false) {
    if (!force && lastFetchedSignature.current === signature) {
      return;
    }
    lastFetchedSignature.current = signature;
    setLoadingExplain(true);
    setExplainError(null);

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload()),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Request failed");
      }
      setExplanation(data as AiExplanation);
    } catch (err) {
      setExplainError(err instanceof Error ? err.message : "Failed to load explanation.");
    } finally {
      setLoadingExplain(false);
    }
  }

  useEffect(() => {
    setQaMessages([]);
    void fetchExplanation(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  async function submitQuestion(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const msgId = `qa-${Date.now()}`;
    setQuestionInput("");
    setQaMessages((prev) => [...prev, { id: msgId, question: trimmed, loading: true }]);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          calculation: buildPayload(),
          question: trimmed,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Request failed");
      }
      setQaMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, loading: false, answer: data.answer } : m))
      );
    } catch (err) {
      setQaMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? {
                ...m,
                loading: false,
                error: err instanceof Error ? err.message : "Unable to answer right now.",
              }
            : m
        )
      );
    }
  }

  function handleAskSubmit(e: React.FormEvent) {
    e.preventDefault();
    void submitQuestion(questionInput);
  }

  const suggestedQuestions = [copy.aiSuggestedQ1, copy.aiSuggestedQ2, copy.aiSuggestedQ3];

  return (
    <section
      aria-labelledby="ai-advisor-heading"
      className="bg-white rounded-2xl border border-[#C8DFCE] p-5 sm:p-7 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2DFD5]">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#14532D] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="ai-advisor-heading" className="text-lg sm:text-xl font-bold text-[#14361C]">
              {copy.aiTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E5D52]">{copy.aiSubtitle}</p>
          </div>
        </div>

        <button
          type="button"
          disabled={loadingExplain}
          onClick={() => void fetchExplanation(true)}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] hover:bg-[#EFECE2] text-sm font-semibold text-[#14361C] flex items-center gap-2 self-start sm:self-center shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw
            className={`w-4 h-4 ${loadingExplain ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>{explanation ? copy.aiRefreshBtn : copy.aiExplainBtn}</span>
        </button>
      </div>

      {/* Explanation Body */}
      {loadingExplain && (
        <div className="py-6 text-center text-sm sm:text-base text-[#4E5D52]">
          {copy.aiLoading}
        </div>
      )}

      {!loadingExplain && explainError && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <div>
            <p className="font-medium">{explainError}</p>
          </div>
        </div>
      )}

      {!loadingExplain && explanation && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF8F2] border border-[#E2DFD5]">
              <h3 className="text-sm sm:text-base font-bold text-[#14361C] mb-1.5">
                {copy.aiWhyBestHeading}
              </h3>
              <p className="text-sm sm:text-base text-[#17241A] leading-relaxed">
                {explanation.whyBest}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8F2] border border-[#E2DFD5]">
              <h3 className="text-sm sm:text-base font-bold text-[#14361C] mb-1.5">
                {copy.aiExpenseImpactHeading}
              </h3>
              <p className="text-sm sm:text-base text-[#17241A] leading-relaxed">
                {explanation.expenseImpact}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#EDF5EF] border border-[#C8DFCE]">
            <h3 className="text-sm sm:text-base font-bold text-[#14361C] mb-3 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
              <span>{copy.aiQuestionsHeading}</span>
            </h3>
            <ul className="space-y-2 text-sm sm:text-base text-[#17241A]">
              {explanation.questionsToAsk.map((q, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-numeric font-bold text-[#14532D] shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs sm:text-sm text-[#4E5D52]">
            {explanation.disclaimer || copy.aiDisclaimerDefault}
          </p>
        </div>
      )}

      {/* Interactive Q&A */}
      <div className="pt-5 border-t border-[#E2DFD5] space-y-4">
        <label
          htmlFor="ai-question-input"
          className="block text-sm sm:text-base font-bold text-[#14361C] flex items-center gap-2"
        >
          <MessageSquare className="w-4 h-4 text-[#1B6B32]" aria-hidden="true" />
          <span>{copy.aiAskLabel}</span>
        </label>

        {/* Suggested Question Buttons */}
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map((sq, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => void submitQuestion(sq)}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] hover:bg-[#EFECE2] text-xs sm:text-sm font-medium text-[#17241A] text-left cursor-pointer transition-colors"
            >
              {sq}
            </button>
          ))}
        </div>

        <form onSubmit={handleAskSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            id="ai-question-input"
            type="text"
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            placeholder={copy.aiAskPlaceholder}
            maxLength={500}
            className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-[#C9C4B5] bg-[#FAF8F2] text-sm sm:text-base text-[#17241A] focus:outline-none focus:border-[#1B6B32] focus:ring-2 focus:ring-[#1B6B32]/20"
          />
          <button
            type="submit"
            disabled={!questionInput.trim()}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-50 text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{copy.aiAskBtn}</span>
          </button>
        </form>

        {/* Q&A History */}
        {qaMessages.length > 0 && (
          <div className="space-y-3 pt-2">
            {qaMessages.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#FAF8F2] border border-[#E2DFD5] space-y-2"
              >
                <p className="text-sm font-bold text-[#14361C]">{item.question}</p>
                {item.loading && (
                  <p className="text-sm text-[#4E5D52]">{copy.aiLoading}</p>
                )}
                {item.error && (
                  <p className="text-sm text-red-700 font-medium">{item.error}</p>
                )}
                {item.answer && (
                  <p className="text-sm sm:text-base text-[#17241A] leading-relaxed whitespace-pre-line">
                    {item.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
