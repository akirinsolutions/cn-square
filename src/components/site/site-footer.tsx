"use client";

import { Phone, MapPin, Clock } from "lucide-react";
import { useLang } from "./language-provider";

export function SiteFooter() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 md:gap-10 lg:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center bg-white text-sm font-bold tracking-tight text-slate-900">
              CN
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-base font-semibold text-white">
                CN Square
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                {t.brandTagline}
              </span>
            </div>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-slate-400">
            {t.footerAbout}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t.footerVisit}
          </h3>
          <p className="flex items-start gap-2 text-sm text-slate-300">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            {t.contactAddress}
          </p>
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <Phone className="h-4 w-4 shrink-0 text-slate-500" />
            <a
              href="tel:+85223842430"
              className="underline-offset-2 hover:underline"
            >
              +852 2384 2430
            </a>
          </p>
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <Clock className="h-4 w-4 shrink-0 text-slate-500" />
            {t.footerHours}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t.footerQuickLinks}
          </h3>
          <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
            {t.footerLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-slate-300 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} CN Square. {t.footerRights}
          </p>
          <p>503 Nathan Road, Mong Kok · +852 2384 2430</p>
        </div>
      </div>
    </footer>
  );
}
