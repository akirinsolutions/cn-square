"use client";

import { Phone, MapPin, Clock, ArrowRight } from "lucide-react";
import { useLang } from "./language-provider";

export function Hero() {
  const { t } = useLang();

  return (
    <section id="home" className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-12 md:py-20 lg:px-8">
        {/* Text column */}
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t.statusOpen}
          </span>

          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              CN Square
            </h1>
            <p className="text-base font-medium uppercase tracking-wider text-slate-500">
              {t.heroSubtitle}
            </p>
          </div>

          <p className="max-w-prose text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.heroBody}
          </p>

          <div className="flex flex-col gap-3 text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              <span>
                <span className="font-medium text-slate-900">
                  {t.heroAddressLabel}
                </span>{" "}
                {t.heroAddressValue}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              <span>
                <span className="font-medium text-slate-900">
                  {t.heroPhoneLabel}
                </span>{" "}
                <a
                  href="tel:+85223842430"
                  className="text-slate-700 underline-offset-2 hover:underline"
                >
                  +852 2384 2430
                </a>
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              <span>
                <span className="font-medium text-slate-900">
                  {t.heroHoursLabel}
                </span>{" "}
                {t.heroHoursValue}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              {t.heroBrowse}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="tel:+85223842430"
              className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t.heroCall}
            </a>
          </div>
        </div>

        {/* Image column */}
        <div className="relative">
          <div className="overflow-hidden border border-slate-200 bg-slate-100">
            <img
              src="/store/store-2.webp"
              alt={t.contactMapTitle}
              className="h-[300px] w-full object-cover sm:h-[420px] md:h-[520px]"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden border border-slate-200 bg-white px-4 py-3 shadow-sm sm:block">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {t.heroBadgeTop}
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {t.heroBadgeBottom}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
