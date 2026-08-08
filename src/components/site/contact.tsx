"use client";

import { Phone, MapPin, Navigation } from "lucide-react";
import { useLang } from "./language-provider";

export function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col gap-3 pb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {t.contactEyebrow}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.contactTitle}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">
            {t.contactBody}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {/* Details */}
          <div className="flex flex-col gap-5">
            <div className="border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.contactAddressTitle}
              </h3>
              <p className="mt-2 flex items-start gap-2 text-lg font-medium text-slate-900">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-slate-500" />
                {t.contactAddress}
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=503+Nathan+Road+Mong+Kok+Hong+Kong"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                {t.contactDirections}
              </a>
            </div>

            <div className="border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.contactPhoneTitle}
              </h3>
              <p className="mt-2 flex items-center gap-2 text-lg font-medium text-slate-900">
                <Phone className="h-5 w-5 shrink-0 text-slate-500" />
                <a
                  href="tel:+85223842430"
                  className="underline-offset-2 hover:underline"
                >
                  +852 2384 2430
                </a>
              </p>
              <p className="mt-2 text-sm text-slate-600">{t.contactPhoneBody}</p>
            </div>

            <div className="border border-slate-200 bg-white p-5 sm:p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.contactGettingHereTitle}
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-slate-700">
                {t.contactGettingHere.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-slate-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden border border-slate-200 bg-slate-100">
            <iframe
              title={t.contactMapTitle}
              src="https://maps.google.com/maps?q=503+Nathan+Road+Mong+Kok+Hong+Kong&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="h-[300px] w-full sm:h-[420px] md:h-full md:min-h-[480px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
