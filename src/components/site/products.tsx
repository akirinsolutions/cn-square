"use client";

import { Brush, PencilRuler, Briefcase } from "lucide-react";
import { useLang } from "./language-provider";

type CategoryKey = "fineArt" | "school" | "office";

export function Products() {
  const { t, locale } = useLang();

  const CATEGORIES: {
    key: CategoryKey;
    title: string;
    description: string;
    image: string;
    alt: string;
    icon: React.ComponentType<{ className?: string }>;
    items: string[];
  }[] = [
    {
      key: "fineArt",
      title:
        locale === "zh-HK" ? "美術用品" : "Fine Art Supplies",
      description:
        locale === "zh-HK"
          ? "為畫家、插畫家同複合媒材創作者而設嘅專業級材料——由畫布到專業畫紙一應俱全。"
          : "A broad selection of professional-grade materials for painters, illustrators, and mixed-media artists — from primed canvases to archival papers.",
      image: "/store/store-4.webp",
      alt:
        locale === "zh-HK"
          ? "CN Square 美術用品貨架，包括顏料、畫筆同畫布"
          : "Shelves of fine art supplies including paints, brushes, and canvases at CN Square",
      icon: Brush,
      items:
        locale === "zh-HK"
          ? [
              "油彩、塑膠彩、水彩",
              "畫筆、調色刀",
              "畫布、素描簿",
              "麥克筆、針筆",
            ]
          : [
              "Oil, acrylic & watercolour paints",
              "Brushes & palette knives",
              "Canvases & sketchbooks",
              "Markers & fineliners",
            ],
    },
    {
      key: "school",
      title:
        locale === "zh-HK" ? "學校文具" : "School Stationery",
      description:
        locale === "zh-HK"
          ? "學生新學期所需——簿、筆、文具套裝同補充裝——按年級同品牌分類擺放。"
          : "Everything students need for the school year — notebooks, writing instruments, geometry sets, and refills — organised by grade and brand.",
      image: "/store/store-5.webp",
      alt:
        locale === "zh-HK"
          ? "CN Square 學校文具區，簿、筆同筆袋"
          : "School stationery section with notebooks, pens, and pencil cases at CN Square",
      icon: PencilRuler,
      items:
        locale === "zh-HK"
          ? [
              "筆記簿、作業簿",
              "原子筆、鉛筆、擦膠",
              "幾何、數學套裝",
              "筆袋、書包",
            ]
          : [
              "Notebooks & exercise books",
              "Pens, pencils & erasers",
              "Geometry & maths sets",
              "Pencil cases & backpacks",
            ],
    },
    {
      key: "office",
      title:
        locale === "zh-HK" ? "辦公室設備" : "Office Equipment",
      description:
        locale === "zh-HK"
          ? "家用同公司辦公室嘅可靠日常必需品，包括打印耗材、檔案收納同桌面整理工具。"
          : "Reliable everyday essentials for home and corporate offices, including printer supplies, filing, and desk organisation tools.",
      image: "/store/store-6.webp",
      alt:
        locale === "zh-HK"
          ? "CN Square 辦公室用品，包括文件夾同打印紙"
          : "Office equipment and supplies at CN Square including folders and printer paper",
      icon: Briefcase,
      items:
        locale === "zh-HK"
          ? [
              "打印紙、墨水匣",
              "文件夾、資料冊",
              "桌面收納、釘書機",
              "標籤、便利貼",
            ]
          : [
              "Printer paper & ink cartridges",
              "Files, folders & binders",
              "Desk organisers & staplers",
              "Labels & sticky notes",
            ],
    },
  ];

  return (
    <section id="products" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col gap-3 pb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {t.productsEyebrow}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.productsTitle}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">
            {t.productsBody}
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <article
                key={cat.key}
                className="group flex flex-col bg-white transition-colors hover:bg-slate-50"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute left-0 top-0 inline-flex h-9 w-9 items-center justify-center bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {cat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                  <ul className="mt-1 grid grid-cols-1 gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-slate-400"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-slate-500">
          {t.productsFootPrefix}{" "}
          <a
            href="tel:+85223842430"
            className="font-medium text-slate-900 underline-offset-2 hover:underline"
          >
            {t.productsFootLink}
          </a>{" "}
          {t.productsFootSuffix}
        </p>
      </div>
    </section>
  );
}
