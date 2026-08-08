"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, MapPin, Globe } from "lucide-react";
import { useLang, LOCALES } from "./language-provider";
import type { Locale } from "@/lib/i18n";

export function SiteHeader() {
  const { t, locale, setLocale, markChosen } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const switchLang = (l: Locale) => {
    setLocale(l);
    markChosen();
  };

  const NAV_LINKS = [
    { label: t.navHome, href: "#home" },
    { label: t.navProducts, href: "#products" },
    { label: t.navAbout, href: "#about" },
    { label: t.navContact, href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors ${
        scrolled
          ? "bg-white/90 border-slate-200 backdrop-blur supports-[backdrop-filter]:bg-white/70"
          : "bg-white border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => handleNav("#home")}
          className="flex items-center gap-2.5 text-left"
          aria-label="CN Square — home"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-slate-900 text-sm font-bold tracking-tight text-white">
            CN
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-semibold tracking-tight text-slate-900">
              CN Square
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              {t.brandTagline}
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-slate-900"
            >
              {link.label}
            </button>
          ))}

          {/* Language switcher */}
          <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
            <Globe className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {LOCALES.map((opt, i) => (
              <button
                key={opt.code}
                onClick={() => switchLang(opt.code)}
                className={`px-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  locale === opt.code
                    ? "text-slate-900"
                    : "text-slate-400 hover:text-slate-700"
                }`}
                aria-pressed={locale === opt.code}
              >
                {opt.sub === "廣東話" ? "繁" : i === 0 ? "EN" : opt.code.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            href="tel:+85223842430"
            className="inline-flex items-center gap-2 bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.navCall}
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="inline-flex h-10 w-10 items-center justify-center text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label={open ? t.navClose : t.navOpen}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="flex items-center justify-between border-b border-slate-100 py-3 text-left text-sm font-medium text-slate-800 last:border-none"
              >
                {link.label}
              </button>
            ))}

            {/* Language row */}
            <div className="flex items-center gap-2 border-b border-slate-100 py-3">
              <Globe className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.langPrompt}
              </span>
              <div className="ml-auto flex items-center gap-2">
                {LOCALES.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => switchLang(opt.code)}
                    className={`border px-2 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      locale === opt.code
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 text-slate-700"
                    }`}
                    aria-pressed={locale === opt.code}
                  >
                    {opt.code === "en" ? "EN" : "繁"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-2 pb-2">
              <a
                href="tel:+85223842430"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                +852 2384 2430
              </a>
              <button
                onClick={() => handleNav("#contact")}
                className="inline-flex items-center justify-center gap-2 border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t.navDirections}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
