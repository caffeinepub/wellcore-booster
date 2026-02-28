import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Check } from "lucide-react";
import type { ProductTier } from "../backend.d.ts";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useGetProductTiers } from "../hooks/useQueries";

const FALLBACK_TIERS: ProductTier[] = [
  {
    id: BigInt(1),
    name: "Single Sachet",
    description:
      "Try Booster once. Ideal for a first-time experience before committing to a routine.",
    discount: BigInt(0),
    price: { description: "per sachet", currency: "INR", amount: BigInt(5700) },
  },
  {
    id: BigInt(2),
    name: "Pack of 5",
    description:
      "Your weekly performance kit. Built for people who know what consistency does.",
    discount: BigInt(10),
    price: { description: "pack of 5", currency: "INR", amount: BigInt(25650) },
  },
  {
    id: BigInt(3),
    name: "Pack of 10",
    description:
      "The full-commitment pack. Maximum savings for the serious performers.",
    discount: BigInt(10),
    price: {
      description: "pack of 10",
      currency: "INR",
      amount: BigInt(51300),
    },
  },
];

function formatPrice(amount: bigint): string {
  return `₹${(Number(amount) / 100).toFixed(0)}`;
}

function getPerSachetPrice(amount: bigint, quantity: number): string {
  const total = Number(amount) / 100;
  return `₹${(total / quantity).toFixed(0)}`;
}

function calculateOriginalTotal(
  amount: bigint,
  discount: bigint,
): number | null {
  if (discount === BigInt(0)) return null;
  const discountFactor = 1 - Number(discount) / 100;
  return Math.round(Number(amount) / discountFactor / 100);
}

function PricingCardSkeleton({ isPopular }: { isPopular: boolean }) {
  return (
    <div
      className="rounded-2xl border border-border p-8"
      style={isPopular ? { background: "oklch(0.33 0.13 145 / 0.06)" } : {}}
    >
      <Skeleton className="h-3 w-20 mb-5" />
      <Skeleton className="h-10 w-28 mb-1" />
      <Skeleton className="h-3 w-16 mb-5" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4 mb-8" />
      <Skeleton className="h-11 w-full rounded-xl" />
    </div>
  );
}

const TIER_QUANTITIES: Record<number, number> = { 0: 1, 1: 5, 2: 10 };

function PricingCard({
  tier,
  isPopular,
  index,
  isVisible,
}: {
  tier: ProductTier;
  isPopular: boolean;
  index: number;
  isVisible: boolean;
}) {
  const price = formatPrice(tier.price.amount);
  const quantity = TIER_QUANTITIES[index] ?? 1;
  const perSachet = getPerSachetPrice(tier.price.amount, quantity);
  const originalTotal = calculateOriginalTotal(
    tier.price.amount,
    tier.discount,
  );
  const discountPct = Number(tier.discount);
  const savings = originalTotal
    ? originalTotal - Number(tier.price.amount) / 100
    : 0;

  const handleScrollToSub = () => {
    const el = document.querySelector("#subscription");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const features = [
    "Premium extract formula",
    "Zero added sugar",
    quantity > 1 ? `${discountPct}% bundle savings` : "Pocket-ready format",
    "Fast-acting, no prep needed",
  ];

  if (isPopular) {
    return (
      <div
        className={`transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{ transitionDelay: `${(index + 1) * 120}ms` }}
      >
        {/* FIX 2: Popular card — full dark-green background, white text, premium elevation */}
        <div
          className="relative flex flex-col rounded-2xl p-8 h-full"
          style={{
            background:
              "linear-gradient(160deg, oklch(0.30 0.13 148) 0%, oklch(0.24 0.11 145) 100%)",
            boxShadow:
              "0 20px 60px oklch(0.24 0.11 145 / 0.5), 0 4px 16px oklch(0.24 0.11 145 / 0.3)",
          }}
        >
          {/* Popular label — pill inside card, top */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
            <span
              className="inline-flex items-center gap-1.5 text-[0.65rem] font-bold tracking-[0.14em] uppercase px-4 py-1.5 rounded-full"
              style={{
                background: "oklch(0.92 0.14 85)",
                color: "oklch(0.24 0.11 145)",
                boxShadow: "0 4px 12px oklch(0.92 0.14 85 / 0.4)",
              }}
            >
              ⚡ Most Popular
            </span>
          </div>

          {/* Savings ribbon */}
          {discountPct > 0 && (
            <div
              className="absolute top-5 right-5 text-[0.65rem] font-bold px-2.5 py-1 rounded-full"
              style={{
                background: "oklch(1 0 0 / 0.15)",
                color: "oklch(1 0 0 / 0.9)",
                border: "1px solid oklch(1 0 0 / 0.2)",
              }}
            >
              Save ₹{savings.toFixed(0)}
            </div>
          )}

          <div className="flex-1 mt-3">
            <h3
              className="text-base font-semibold mb-4"
              style={{ color: "oklch(1 0 0 / 0.7)" }}
            >
              {tier.name}
            </h3>

            {/* Price display — large, white */}
            <div className="mb-1">
              <span
                className="stat-number"
                style={{
                  fontSize: "3.25rem",
                  lineHeight: "1",
                  color: "oklch(1 0 0)",
                }}
              >
                {price}
              </span>
            </div>

            <div className="flex items-center gap-3 mb-5">
              {originalTotal && (
                <span
                  className="text-sm line-through"
                  style={{ color: "oklch(1 0 0 / 0.4)" }}
                >
                  ₹{originalTotal}
                </span>
              )}
              <span
                className="text-[0.7rem] font-semibold tracking-[0.1em] uppercase"
                style={{ color: "oklch(1 0 0 / 0.6)" }}
              >
                {perSachet}/sachet
              </span>
            </div>

            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "oklch(1 0 0 / 0.65)" }}
            >
              {tier.description}
            </p>

            {/* Checklist — white on dark */}
            <ul className="space-y-2.5 mb-8">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "oklch(1 0 0 / 0.85)" }}
                >
                  <div
                    className="w-4.5 h-4.5 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{
                      background: "oklch(1 0 0 / 0.15)",
                      width: "18px",
                      height: "18px",
                    }}
                  >
                    <Check
                      size={11}
                      color="oklch(1 0 0 / 0.9)"
                      strokeWidth={2.5}
                    />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <Button
            onClick={handleScrollToSub}
            className="w-full font-bold h-12 text-[0.9375rem] rounded-xl transition-all duration-200 group"
            style={{
              background: "oklch(1 0 0)",
              color: "oklch(0.24 0.11 145)",
              boxShadow: "0 4px 16px oklch(0 0 0 / 0.25)",
            }}
          >
            Start Your Routine
            <ArrowRight
              size={14}
              className="ml-2 group-hover:translate-x-1 transition-transform duration-200"
            />
          </Button>
        </div>
      </div>
    );
  }

  // Non-popular card
  return (
    <div
      className={`transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${(index + 1) * 120}ms` }}
    >
      <div className="relative flex flex-col rounded-2xl border border-border bg-card p-8 h-full hover:border-brand-green/35 hover:shadow-card-hover transition-all duration-300">
        {discountPct > 0 && (
          <span
            className="absolute top-5 right-5 text-[0.65rem] font-bold px-2.5 py-1 rounded-full"
            style={{
              background: "oklch(0.33 0.13 145 / 0.1)",
              color: "oklch(0.33 0.13 145)",
              border: "1px solid oklch(0.33 0.13 145 / 0.2)",
            }}
          >
            {discountPct}% off
          </span>
        )}

        <div className="flex-1">
          <h3
            className="text-base font-semibold mb-4"
            style={{ color: "oklch(0.50 0.012 250)" }}
          >
            {tier.name}
          </h3>

          <div className="mb-1">
            <span
              className="stat-number"
              style={{
                fontSize: "2.75rem",
                lineHeight: "1",
                color: "oklch(0.15 0.015 250)",
              }}
            >
              {price}
            </span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            {originalTotal && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{originalTotal}
              </span>
            )}
            <span className="text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-muted-foreground">
              {perSachet}/sachet
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            {tier.description}
          </p>

          <ul className="space-y-2.5 mb-8">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 text-sm text-foreground"
              >
                <Check
                  size={14}
                  className="text-brand-green flex-shrink-0"
                  strokeWidth={2.5}
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <Button
          variant="outline"
          onClick={handleScrollToSub}
          className="w-full font-semibold h-11 text-sm rounded-xl border-2 border-brand-green/25 text-foreground hover:border-brand-green hover:bg-brand-green/5 transition-all duration-200 group"
        >
          Start Your Routine
          <ArrowRight
            size={13}
            className="ml-2 group-hover:translate-x-1 transition-transform duration-200"
          />
        </Button>
      </div>
    </div>
  );
}

export default function PricingSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const { data: tiers, isLoading } = useGetProductTiers();

  const displayTiers = tiers && tiers.length > 0 ? tiers : FALLBACK_TIERS;

  const handleSubscribe = () => {
    const el = document.querySelector("#subscription");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-5 justify-center">
            <span className="w-6 h-px bg-brand-green" />
            <span className="eyebrow">Pricing</span>
            <span className="w-6 h-px bg-brand-green" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Simple Pricing.{" "}
            <span className="text-brand-green">Clear Value.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Start with one sachet. Build your routine with a bundle.
          </p>
        </div>

        {/* Pricing cards — middle card raised */}
        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6 items-center">
            {[0, 1, 2].map((i) => (
              <PricingCardSkeleton key={i} isPopular={i === 1} />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4 lg:gap-6 items-center">
            {displayTiers.map((tier, index) => (
              <PricingCard
                key={tier.id.toString()}
                tier={tier}
                isPopular={index === 1}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        )}

        {/* Secondary CTA */}
        <div
          className={`mt-14 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="text-sm mb-4"
            style={{ color: "oklch(0.55 0.012 250)" }}
          >
            Want the best value? Subscribe for recurring savings.
          </p>
          <Button
            variant="outline"
            onClick={handleSubscribe}
            className="border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white font-semibold px-8 h-11 rounded-xl transition-all duration-200"
          >
            Subscribe & Save
          </Button>
        </div>
      </div>
    </section>
  );
}
