"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink, Pencil, RefreshCw } from "lucide-react";
import { useLang } from "./language-provider";
import { GoogleLogo } from "./google-logo";
import type { ReviewItem } from "@/app/api/reviews/route";

type ReviewsData = {
  live: boolean;
  rating: number;
  reviewCount: number;
  reviews: ReviewItem[];
  placeName?: string;
  fallbackReason?: string;
};

const GOOGLE_PROFILE_URL =
  "https://www.google.com/maps/search/?api=1&query=CN+Square+503+Nathan+Road+Mong+Kok";

// Google's yellow for stars
const STAR_COLOR = "fill-amber-400 text-amber-400";
const STAR_EMPTY_COLOR = "fill-slate-200 text-slate-200";

function StarRow({
  rating,
  size = "h-4 w-4",
  ariaLabel,
}: {
  rating: number;
  size?: string;
  ariaLabel: string;
}) {
  const rounded = Math.round(rating * 2) / 2; // nearest 0.5
  const fullStars = Math.floor(rounded);
  const hasHalf = rounded - fullStars >= 0.5;

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={ariaLabel}
      role="img"
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < fullStars;
        const half = hasHalf && i === fullStars;
        return (
          <span key={i} className="relative inline-block">
            <Star className={`${size} ${STAR_EMPTY_COLOR}`} aria-hidden="true" />
            {(filled || half) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: half ? "50%" : "100%" }}
              >
                <Star className={`${size} ${STAR_COLOR}`} aria-hidden="true" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

function ReviewCard({ review }: { review: ReviewItem }) {
  const initial = (review.author || "?").charAt(0).toUpperCase();
  return (
    <figure className="flex flex-col gap-3 bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {review.profilePhoto ? (
            <img
              src={review.profilePhoto}
              alt=""
              className="h-9 w-9 rounded-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
              {initial}
            </span>
          )}
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-900">
              {review.author}
            </span>
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
              {review.role && <span>{review.role}</span>}
              {review.role && review.relativeTime && (
                <span aria-hidden="true">·</span>
              )}
              {review.relativeTime && <span>{review.relativeTime}</span>}
            </div>
          </div>
        </div>
        <GoogleLogo className="h-4 w-4" />
      </div>

      <StarRow
        rating={review.rating}
        ariaLabel={`${review.rating} out of 5 stars`}
      />

      <blockquote className="text-sm leading-relaxed text-slate-700 line-clamp-6">
        {review.text}
      </blockquote>
    </figure>
  );
}

function SkeletonCard() {
  return (
    <div className="flex flex-col gap-3 bg-white p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-slate-200" />
        <div className="flex flex-col gap-1">
          <div className="h-3 w-24 bg-slate-200" />
          <div className="h-2 w-16 bg-slate-100" />
        </div>
      </div>
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-4 w-4 bg-slate-200" />
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="h-3 w-full bg-slate-100" />
        <div className="h-3 w-full bg-slate-100" />
        <div className="h-3 w-3/4 bg-slate-100" />
      </div>
    </div>
  );
}

type Status = "loading" | "ok" | "error";

export function Reviews() {
  const { t } = useLang();
  const [data, setData] = useState<ReviewsData | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [nonce, setNonce] = useState(0); // bump to retry

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    fetch("/api/reviews", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`http-${r.status}`);
        return r.json();
      })
      .then((d: ReviewsData) => {
        if (cancelled) return;
        setData(d);
        setStatus("ok");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [nonce]);

  const retry = () => {
    setStatus("loading");
    setNonce((n) => n + 1);
  };

  const rating = data?.rating ?? 4.7;
  const reviewCount = data?.reviewCount ?? 179;
  const reviews = data?.reviews ?? [];
  const isLive = data?.live === true;
  const showSkeleton = status === "loading";
  const showError = status === "error";

  return (
    <section id="reviews" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-12">
          {/* Left: rating summary */}
          <div className="flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.reviewsEyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.reviewsTitle}
            </h2>
            <p className="max-w-prose text-base leading-relaxed text-slate-600">
              {t.reviewsBody}
            </p>

            {/* Google lockup + rating */}
            <div className="mt-2 border-t border-slate-200 pt-5">
              <div className="flex items-center gap-2">
                <GoogleLogo className="h-6 w-6" />
                <span className="text-sm font-semibold text-slate-700">
                  {t.reviewsGoogleReviews}
                </span>
                {isLive ? (
                  <span className="ml-auto inline-flex items-center gap-1.5 border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {t.reviewsLiveNote}
                  </span>
                ) : null}
              </div>

              <div className="mt-4 flex items-end gap-5">
                <div className="flex flex-col">
                  <span className="text-5xl font-bold leading-none tracking-tight text-slate-900">
                    {rating.toFixed(1)}
                  </span>
                  <span className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-500">
                    {t.reviewsOutOf}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <StarRow
                    rating={rating}
                    size="h-5 w-5"
                    ariaLabel={t.reviewsStarsAria(rating)}
                  />
                  <p className="text-sm text-slate-600">
                    {t.reviewsBasedOn}{" "}
                    <span className="font-semibold text-slate-900">
                      {reviewCount}
                    </span>{" "}
                    {t.reviewsOutOf}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {t.reviewsVerified}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                {t.reviewsWrite}
              </a>
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
              >
                {t.reviewsReadAll}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {!isLive && !showSkeleton && !showError && t.reviewsSampleNote && (
              <p className="text-[11px] text-slate-400">{t.reviewsSampleNote}</p>
            )}
          </div>

          {/* Right: review cards */}
          <div>
            {showSkeleton ? (
              <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : showError ? (
              <div className="flex flex-col items-start gap-3 border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm text-slate-700">{t.reviewsError}</p>
                <button
                  onClick={retry}
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  {t.reviewsRetry}
                </button>
              </div>
            ) : (
              <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2">
                {reviews.map((r, i) => (
                  <ReviewCard key={`${r.author}-${i}`} review={r} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
