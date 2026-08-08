"use client";

import { CheckCircle2 } from "lucide-react";
import { useLang } from "./language-provider";

export function About() {
  const { t } = useLang();

  const HIGHLIGHTS = [
    { title: t.aboutH1, body: t.aboutH1Body },
    { title: t.aboutH2, body: t.aboutH2Body },
    { title: t.aboutH3, body: t.aboutH3Body },
  ];

  return (
    <section id="about" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          {/* Text */}
          <div className="flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.aboutEyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.aboutTitle}
            </h2>
            <div className="flex flex-col gap-4 text-base leading-relaxed text-slate-600">
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
            </div>

            <ul className="mt-2 flex flex-col gap-3">
              {HIGHLIGHTS.map((h) => (
                <li key={h.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {h.title}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {h.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Image collage */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/store/store-1.webp"
                alt={t.contactMapTitle}
                className="h-48 w-full object-cover sm:h-64 md:h-72"
                loading="lazy"
              />
            </div>
            <div className="overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/store/store-3.webp"
                alt={t.contactMapTitle}
                className="h-40 w-full object-cover sm:h-48"
                loading="lazy"
              />
            </div>
            <div className="overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/store/store-7.webp"
                alt={t.contactMapTitle}
                className="h-40 w-full object-cover sm:h-48"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
