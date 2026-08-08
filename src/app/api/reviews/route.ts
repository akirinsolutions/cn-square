import { NextResponse } from "next/server";

// Next.js route segment config: cache the response for 1 hour on Vercel's
// edge / function layer so we don't hit the Google Places API on every visit.
export const revalidate = 3600; // seconds

const PLACE_ID = process.env.GOOGLE_PLACE_ID;
const API_KEY = process.env.GOOGLE_PLACES_API_KEY;

export type ReviewItem = {
  author: string;
  rating: number;
  text: string;
  time: number; // unix ms
  profilePhoto?: string;
  relativeTime?: string;
  role?: string;
  language?: string;
};

export type ReviewsResponse = {
  live: boolean;
  rating: number;
  reviewCount: number;
  reviews: ReviewItem[];
  placeName?: string;
  fallbackReason?: string;
};

// Real Google reviews for CN Square, captured from the public Google Maps
// listing. These are shown until GOOGLE_PLACE_ID + GOOGLE_PLACES_API_KEY are
// configured, at which point the route returns live data instead.
// Profile photos were cropped from the same Google Maps screenshots and
// stored under /public/store/reviewers/<slug>.png.
const FALLBACK: ReviewsResponse = {
  live: false,
  rating: 4.7,
  reviewCount: 179,
  placeName: "CN Square",
  fallbackReason: "no-api-key",
  reviews: [
    {
      author: "Sirinut May Thanatrakolsri",
      rating: 5,
      text: "Heaven for those who love stationery..",
      time: Date.now() - 1000 * 60 * 60 * 24 * 120, // ~4 months ago
      relativeTime: "4 months ago",
      role: "5 reviews",
      profilePhoto: "/store/reviewers/sirinut-may-thanatrakolsri.png",
      language: "en",
    },
    {
      author: "Joy Tan",
      rating: 5,
      text: "Excellent source of art supplies as well stationery all in the one place. You will find pens, paint, paper and craft books and craft materials. They cover supplies for school and the office. A one stop shop.",
      time: Date.now() - 1000 * 60 * 60 * 24 * 365 * 9, // ~9 years ago
      relativeTime: "9 years ago",
      role: "Local Guide · 526 reviews · 1,687 photos",
      profilePhoto: "/store/reviewers/joy-tan.png",
      language: "en",
    },
    {
      author: "Ryan Lam",
      rating: 5,
      text: "If you need any ART supply ever known to mankind, you can probably find it here. It’s got a few floors for the art nerd to truly explore and go on a treasure hunt of some sort.",
      time: Date.now() - 1000 * 60 * 60 * 24 * 365 * 4, // ~4 years ago
      relativeTime: "4 years ago",
      role: "Local Guide · 163 reviews · 56 photos",
      profilePhoto: "/store/reviewers/ryan-lam.png",
      language: "en",
    },
    {
      author: "Sam L",
      rating: 5,
      text: "Spacious stationery supermarket here. Ideal for artists who need their paintings tools too",
      time: Date.now() - 1000 * 60 * 60 * 24 * 270, // ~9 months ago
      relativeTime: "9 months ago",
      role: "Local Guide · 352 reviews · 632 photos",
      profilePhoto: "/store/reviewers/sam-l.png",
      language: "en",
    },
  ],
};

type PlacesApiResponse = {
  status: string;
  error_message?: string;
  result?: {
    name?: string;
    rating?: number;
    user_ratings_total?: number;
    reviews?: Array<{
      author_name?: string;
      rating?: number;
      text?: string;
      time?: number; // unix seconds
      profile_photo_url?: string;
      relative_time_description?: string;
      language?: string;
    }>;
  };
};

async function fetchLiveReviews(): Promise<ReviewsResponse> {
  if (!PLACE_ID || !API_KEY) {
    return { ...FALLBACK, fallbackReason: "no-api-key" };
  }

  const url =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${encodeURIComponent(PLACE_ID)}` +
    `&fields=name,rating,user_ratings_total,reviews` +
    `&reviews_sort=newest` +
    `&key=${encodeURIComponent(API_KEY)}`;

  try {
    const res = await fetch(url, {
      // Revalidate the upstream fetch on the Next.js data cache layer too.
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      return { ...FALLBACK, fallbackReason: `http-${res.status}` };
    }
    const data: PlacesApiResponse = await res.json();

    if (data.status !== "OK" || !data.result) {
      return {
        ...FALLBACK,
        fallbackReason: data.error_message || data.status || "unknown",
      };
    }

    const reviews: ReviewItem[] = (data.result.reviews ?? [])
      .filter((r) => r.text && r.text.trim().length > 0)
      .slice(0, 8)
      .map((r) => ({
        author: r.author_name ?? "Google User",
        rating: typeof r.rating === "number" ? r.rating : 5,
        text: r.text as string,
        time: (r.time ?? 0) * 1000,
        profilePhoto: r.profile_photo_url,
        relativeTime: r.relative_time_description,
        // Google's Place Details API does not return the reviewer's "Local
        // Guide · X reviews" badge; that comes from the rendered Maps UI.
        role: undefined,
        language: r.language,
      }));

    return {
      live: true,
      rating: data.result.rating ?? FALLBACK.rating,
      reviewCount: data.result.user_ratings_total ?? FALLBACK.reviewCount,
      placeName: data.result.name ?? "CN Square",
      reviews,
    };
  } catch (e) {
    return {
      ...FALLBACK,
      fallbackReason: e instanceof Error ? e.message : "fetch-error",
    };
  }
}

export async function GET() {
  const data = await fetchLiveReviews();
  return NextResponse.json(data, {
    headers: {
      // Allow the browser to cache too, but always revalidate
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
