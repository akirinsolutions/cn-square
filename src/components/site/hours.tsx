"use client";

import { Clock } from "lucide-react";
import { useLang } from "./language-provider";

export function Hours() {
  const { t } = useLang();

  return (
    <section id="hours" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Clock className="h-4 w-4" />
              {t.hoursEyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.hoursTitle}
            </h2>
            <p className="max-w-prose text-base leading-relaxed text-slate-600">
              {t.hoursBody}
            </p>
            <div className="mt-2 inline-flex w-fit items-center gap-2 border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t.hoursOpenNow}
            </div>
          </div>

          <div className="overflow-hidden border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <caption className="sr-only">CN Square {t.hoursEyebrow}</caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left">
                  <th
                    scope="col"
                    className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {t.hoursColDay}
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {t.hoursColOpen}
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {t.hoursColClose}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {t.days.map((day) => (
                  <tr key={day} className="hover:bg-slate-50">
                    <th
                      scope="row"
                      className="px-5 py-3 text-left font-medium text-slate-900"
                    >
                      {day}
                    </th>
                    <td className="px-5 py-3 text-slate-700">{t.openTime}</td>
                    <td className="px-5 py-3 text-slate-700">{t.closeTime}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-200 bg-slate-50">
                  <td colSpan={3} className="px-5 py-3 text-xs text-slate-500">
                    {t.hoursFooterNote}{" "}
                    <a
                      href="tel:+85223842430"
                      className="font-medium text-slate-900 underline-offset-2 hover:underline"
                    >
                      {t.hoursFooterLink}
                    </a>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
