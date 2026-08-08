"use client";

import { useState } from "react";
import { useLang, LOCALES } from "./language-provider";
import type { Locale } from "@/lib/i18n";
import { Check } from "lucide-react";

export function LanguageSelector() {
  const { locale, setLocale, markChosen, hasChosen, t } = useLang();
  // picked is initialised once from the auto-detected locale; user can change
  // it before confirming. We intentionally do NOT sync it back to `locale`
  // afterwards, because once chosen the modal is dismissed.
  const [picked, setPicked] = useState<Locale>(locale);

  // The provider only mounts children after hydration, so by the time this
  // component renders, `hasChosen` is the real client-side value. No effect
  // or mounted flag is needed.
  if (hasChosen) return null;

  const confirm = () => {
    setLocale(picked);
    markChosen();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-prompt-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      {/* Backdrop (clicking it confirms with the currently picked language) */}
      <button
        type="button"
        aria-label={t.langEnter}
        onClick={confirm}
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex flex-col gap-1 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            CN Square · 旺角
          </p>
          <h2
            id="lang-prompt-title"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            {t.langPrompt}
          </h2>
          <p className="text-sm text-slate-500">{t.langSub}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {LOCALES.map((opt) => {
            const selected = picked === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => setPicked(opt.code)}
                className={`flex items-center justify-between border px-4 py-4 text-left transition-colors ${
                  selected
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                }`}
                aria-pressed={selected}
              >
                <span className="flex flex-col">
                  <span className="text-base font-semibold">{opt.label}</span>
                  <span
                    className={`text-xs ${
                      selected ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {opt.sub}
                  </span>
                </span>
                {selected && <Check className="h-5 w-5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={confirm}
          className="mt-6 inline-flex w-full items-center justify-center bg-slate-900 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-slate-700"
        >
          {t.langEnter} →
        </button>

        <p className="mt-4 text-center text-[11px] text-slate-400">
          {t.langRemember}
        </p>
      </div>
    </div>
  );
}
