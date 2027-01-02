import { ChevronDown, Star } from "lucide-react";

type GoogleReviewsProps = {
  googleProfileUrl: string;
};

const reviews = [
  {
    author: "Abdullah Khan",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocKklnr9xA_RqEO_kvakiUTcqjbTZ0m4dJ6ZJLvi6QV4NuzxMw=w36-h36-p-rp-mo-br100",
    reviewCount: "1 review",
    source: "Google",
    published: "3 weeks ago",
    text:
      "Amazing experience at Himalaya Villas! The villas are beautifully designed, and the staff is super friendly. Perfect for a relaxing getaway in the hills. Highly recommend!",
    response:
      "Thank you for your kind words! We're glad you enjoyed our villas, hospitality, and peaceful surroundings. We look forward to welcoming you again at Himalaya Villas & Resort!",
  },
  {
    author: "mianabdullaha",
    avatar:
      "https://lh3.googleusercontent.com/local-reviews/AJMZ0QftlnsLB8VReEIa8q3x-FUIWL9jAVnw9OiPzFml0xLx7k1DporKgZdMXGALflbNzntF3w=w36-h36-p-rp-br100",
    source: "Tripadvisor",
    published: "6 months ago",
    text:
      "Had a great stay at Hamalaya Villas. The rooms were clean, comfortable, and well-maintained, with beautiful views all around. What really stood out was the family-friendly environment, with activities for kids, open play areas, and direct access to a hiking trail nearby. A peaceful and refreshing place to relax in Bhurban.",
  },
  {
    author: "Husnain",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocKL3Zxci7sHbeLZOShBt7pEi-X4JTIFQFSZy8HHv-O7PqzWUQ=w36-h36-p-rp-mo-br100",
    reviewCount: "6 reviews",
    source: "Google",
    published: "3 months ago",
    text:
      "We had a wonderful stay at Himalaya Villas & Resort. The villa was clean, comfortable, and beautifully designed, with amazing mountain views. It is one of the best luxury villas in Murree for a peaceful family getaway. We really enjoyed the relaxing atmosphere and friendly service.",
    response:
      "Thank you for your wonderful review we're so glad you enjoyed your peaceful stay and the mountain views, and we look forward to welcoming your family back soon!",
  },
  {
    author: "Muhammad tufail",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocK417oVHjbLP1kiZS1bZVZ1dn_ookk17JnOUE_qYwAuI0rKvw=w36-h36-p-rp-mo-br100",
    reviewCount: "2 reviews",
    source: "Google",
    published: "a month ago",
    text:
      "Our stay at Himalaya Villas and Resort was memorable. It is a great resort in Murree, Pakistan for families and groups looking for comfortable accommodation in a scenic location. We would happily consider staying here again.",
    response:
      "Thank you for your wonderful feedback! We're delighted to hear that you had a memorable stay at Himalaya Villas and Resort.",
  },
  {
    author: "Ramis Abbas",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocJIVvvzHo0-s9Z2JvUx1u2Wzr0WKshnTqOsahypdmvV53zzyA=w36-h36-p-rp-mo-br100",
    reviewCount: "4 reviews",
    source: "Google",
    published: "a month ago",
    text:
      "We visited Murree as a couple and really enjoyed our stay. Himalaya Villas and Resort is a peaceful resort in Bhurban with a relaxing atmosphere. It is a good choice for couples looking for a comfortable stay away from the busy areas of Murree.",
    response: "Thank you so much Ramis Abbas.",
  },
  {
    author: "Hasnain Ali",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocJNlMgYDflcLhQUPamTwPSKDaS8POulsR8Ra1tfYLjQR9szNA=w36-h36-p-rp-mo-br100",
    reviewCount: "2 reviews",
    source: "Google",
    published: "3 months ago",
    text:
      "We had a lovely stay at Himalaya Villas & Resort. The villa was clean, comfortable, and perfect for a family trip. The peaceful surroundings and beautiful mountain views made our stay even better. Highly recommended for anyone visiting Murree.",
    response:
      "Thank you for the lovely review we're so happy your family enjoyed the comfort, peaceful surroundings, and mountain views, and we truly appreciate the recommendation!",
  },
];

export default function GoogleReviews({
  googleProfileUrl,
}: GoogleReviewsProps) {
  return (
    <div>
      <div className="mb-8 flex items-center gap-4">
        <div className="text-4xl font-semibold text-neutral-900">4.8</div>
        <div>
          <div className="flex gap-1 text-[#c9a55b]" aria-label="4.8 out of 5 stars">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-600 underline underline-offset-2"
          >
            View our Google Business Profile
          </a>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.author}
            className="rounded-2xl border border-gray-200 bg-white p-6"
          >
            <div className="flex items-start gap-3">
              <img
                src={review.avatar}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
              <div className="min-w-0">
                <h3 className="font-semibold text-neutral-900">{review.author}</h3>
                {review.reviewCount && (
                  <p className="text-xs text-gray-500">{review.reviewCount}</p>
                )}
                <p className="text-xs text-gray-500">
                  {review.published} on {review.source}
                </p>
              </div>
            </div>

            <div className="mt-4 flex text-[#c9a55b]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{review.text}</p>

            {review.response && (
              <details className="group mt-5 border-l-2 border-[#c9a55b] pl-4">
                <summary className="cursor-pointer list-none text-xs font-semibold text-neutral-800 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-3">
                    Response from the owner
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                  </span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {review.response}
                </p>
              </details>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
