import { Skeleton } from "@/components/ui/skeleton";
import { Star } from "lucide-react";
import type { Testimonial } from "../backend.d.ts";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useGetTestimonials } from "../hooks/useQueries";

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    name: "Aryan Mehta",
    role: "Product Manager, Bangalore",
    quote:
      "I carry Booster in my jacket pocket every day. No more afternoon crashes during back-to-back standups. It's become part of my kit.",
    rating: BigInt(5),
  },
  {
    name: "Priya Sharma",
    role: "MBA Student, Delhi",
    quote:
      "Exam season used to wreck me by 2pm. With Booster, I can actually hold focus through evening study sessions. Game changer.",
    rating: BigInt(5),
  },
  {
    name: "Karan Patel",
    role: "Startup Founder, Mumbai",
    quote:
      "Tried everything — coffee, energy drinks, supplements. Booster is the only thing that gives me consistent output without the jittery feeling.",
    rating: BigInt(5),
  },
  {
    name: "Divya Nair",
    role: "UX Designer, Hyderabad",
    quote:
      "It's clean, it's quick, and it actually works. The fact that it fits in my bag without taking up space is a huge bonus.",
    rating: BigInt(4),
  },
  {
    name: "Rohan Singh",
    role: "Fitness Coach, Pune",
    quote:
      "Recommend it to my clients who need sustained focus for long training sessions. Clean ingredients, no fluff.",
    rating: BigInt(5),
  },
  {
    name: "Anika Joshi",
    role: "Content Strategist, Chennai",
    quote:
      "As someone who can't stand the taste of most energy drinks, Booster is refreshing — literally and figuratively.",
    rating: BigInt(5),
  },
];

const STAR_POSITIONS = [1, 2, 3, 4, 5] as const;

function StarRating({ rating }: { rating: bigint }) {
  const count = Math.min(5, Math.max(0, Number(rating)));
  return (
    <div className="flex gap-0.5">
      {STAR_POSITIONS.map((pos) => (
        <Star
          key={pos}
          size={13}
          className={
            pos <= count
              ? "text-amber-400 fill-amber-400"
              : "text-border fill-border"
          }
        />
      ))}
    </div>
  );
}

function TestimonialCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border p-6">
      <Skeleton className="h-3 w-24 mb-4" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-2/3 mb-6" />
      <Skeleton className="h-3 w-28 mb-1" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
  isVisible,
}: {
  testimonial: Testimonial;
  index: number;
  isVisible: boolean;
}) {
  // Initials for avatar
  const initials = testimonial.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`group transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${(index % 3) * 120}ms` }}
    >
      <div className="h-full p-7 rounded-2xl border border-border bg-card hover:border-brand-green/25 hover:shadow-card-hover transition-all duration-300 flex flex-col">
        {/* Stars at top */}
        <StarRating rating={testimonial.rating} />

        {/* Quote — larger, more editorial */}
        <p
          className="text-[0.9375rem] leading-[1.7] mt-4 mb-6 flex-1"
          style={{ color: "oklch(0.28 0.012 250)", fontStyle: "italic" }}
        >
          "{testimonial.quote}"
        </p>

        {/* Author row with initials avatar */}
        <div
          className="flex items-center gap-3 pt-4"
          style={{ borderTop: "1px solid oklch(0.91 0.006 100)" }}
        >
          <div
            className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-[0.6875rem] font-bold text-white"
            style={{ background: "oklch(0.33 0.13 145)" }}
          >
            {initials}
          </div>
          <div>
            <div
              className="text-sm font-semibold leading-tight"
              style={{ color: "oklch(0.15 0.015 250)" }}
            >
              {testimonial.name}
            </div>
            <div
              className="text-[0.75rem] mt-0.5"
              style={{ color: "oklch(0.55 0.012 250)" }}
            >
              {testimonial.role}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SocialProofSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });
  const { data: testimonials, isLoading } = useGetTestimonials();

  const displayTestimonials =
    testimonials && testimonials.length > 0
      ? testimonials
      : FALLBACK_TESTIMONIALS;

  return (
    <section
      id="reviews"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-secondary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-5 justify-center">
            <span className="w-6 h-px bg-brand-green" />
            <span className="eyebrow">Real Results</span>
            <span className="w-6 h-px bg-brand-green" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Trusted by <span className="text-brand-green">High Performers</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From corporate boardrooms to campus libraries — Booster delivers.
          </p>
        </div>

        {/* Testimonials grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <TestimonialCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
            {displayTestimonials.slice(0, 6).map((testimonial, index) => (
              <TestimonialCard
                key={`${testimonial.name}-${index}`}
                testimonial={testimonial}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        )}

        {/* Performance Challenge callout */}
        <div
          className={`mt-16 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div
            className="relative overflow-hidden rounded-3xl p-10 lg:p-14 text-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.17 0.035 155) 0%, oklch(0.22 0.05 148) 100%)",
              border: "1px solid oklch(1 0 0 / 0.08)",
            }}
          >
            {/* Background glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden
              style={{
                background:
                  "radial-gradient(ellipse 60% 60% at 50% 120%, oklch(0.42 0.14 145 / 0.25), transparent 70%)",
              }}
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 mb-5">
                <span
                  className="eyebrow"
                  style={{ color: "oklch(0.50 0.11 145)" }}
                >
                  🏆 Performance Challenge
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                Take the 7-Day
                <br />
                Performance Challenge.
              </h3>
              <p
                className="text-lg max-w-lg mx-auto mb-8 leading-relaxed"
                style={{ color: "oklch(1 0 0 / 0.65)" }}
              >
                Try Booster every day for a week. Feel the difference in your
                focus, energy, and performance. Or your money back.
              </p>
              <button
                type="button"
                onClick={() => {
                  const el = document.querySelector("#pricing");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 text-sm"
                style={{
                  background: "oklch(0.33 0.13 145)",
                  boxShadow: "0 8px 28px oklch(0.33 0.13 145 / 0.5)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "oklch(0.24 0.11 145)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "oklch(0.33 0.13 145)";
                }}
              >
                Start the Challenge
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
