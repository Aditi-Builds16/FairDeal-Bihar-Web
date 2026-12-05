import { RotateCcw } from "lucide-react";
import type { Language } from "../types";
import { t } from "../i18n/translations";

interface ResetConfirmModalProps {
  language: Language;
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ResetConfirmModal({
  language,
  isOpen,
  onConfirm,
  onCancel,
}: ResetConfirmModalProps) {
  if (!isOpen) return null;
  const copy = t(language);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E2DFD5] p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="reset-modal-title" className="text-lg font-bold text-[#17241A]">
              {copy.resetConfirmTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#4E5D52]">{copy.resetConfirmDesc}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] px-5 py-2.5 rounded-xl border border-[#C9C4B5] bg-white text-[#17241A] text-sm font-semibold hover:bg-[#FAF8F2] cursor-pointer"
          >
            {copy.resetConfirmCancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 cursor-pointer"
          >
            {copy.resetConfirmYes}
          </button>
        </div>
      </div>
    </div>
  );
}
