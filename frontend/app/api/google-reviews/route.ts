import { NextResponse } from "next/server";

type GoogleReview = {
  authorAttribution?: {
    displayName?: string;
  };
  rating?: number;
  text?: {
    text?: string;
  };
  originalText?: {
    text?: string;
  };
  relativePublishTimeDescription?: string;
  publishTime?: string;
};

type GooglePlace = {
  displayName?: {
    text?: string;
  };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GoogleReview[];
};

export const dynamic = "force-dynamic";

export async function GET() {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "GOOGLE_MAPS_API_KEY is not configured." },
      { status: 503 },
    );
  }

  const textQuery =
    process.env.GOOGLE_PLACE_QUERY ||
    "Himalaya Villas and Resort, Bhurban, Murree";

  const response = await fetch(
    "https://places.googleapis.com/v1/places:searchText",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "places.displayName,places.rating,places.userRatingCount,places.googleMapsUri,places.reviews",
      },
      body: JSON.stringify({ textQuery, pageSize: 1 }),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    const detail = await response.text();
    console.error("Google Places API failed:", response.status, detail);
    return NextResponse.json(
      { error: "Unable to fetch Google reviews." },
      { status: 502 },
    );
  }

  const data = (await response.json()) as { places?: GooglePlace[] };
  const place = data.places?.[0];

  if (!place) {
    return NextResponse.json(
      { error: "Google place could not be found." },
      { status: 404 },
    );
  }

  return NextResponse.json({
    name: place.displayName?.text,
    rating: place.rating,
    reviewCount: place.userRatingCount,
    profileUrl: place.googleMapsUri,
    reviews: (place.reviews || []).map((review) => ({
      author: review.authorAttribution?.displayName || "Google user",
      rating: review.rating,
      text: review.text?.text || review.originalText?.text || "",
      published: review.relativePublishTimeDescription || review.publishTime,
    })),
  });
}
