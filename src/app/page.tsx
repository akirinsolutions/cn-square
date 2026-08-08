"use client";

import { LanguageProvider } from "@/components/site/language-provider";
import { LanguageSelector } from "@/components/site/language-selector";
import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { Products } from "@/components/site/products";
import { Reviews } from "@/components/site/reviews";
import { About } from "@/components/site/about";
import { Hours } from "@/components/site/hours";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/site-footer";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-white">
        <LanguageSelector />
        <SiteHeader />
        <main className="flex-1">
          <Hero />
          <Products />
          <Reviews />
          <About />
          <Hours />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </LanguageProvider>
  );
}
