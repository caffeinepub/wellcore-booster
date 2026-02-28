import { Activity, Rocket, Zap } from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const benefits = [
  {
    icon: Rocket,
    title: "Sustained Power",
    description:
      "Extract-based formula designed to support hours of output, not just minutes. Consistent energy that keeps pace with your schedule.",
    highlight: "Hours, not minutes.",
  },
  {
    icon: Activity,
    title: "Steady Performance",
    description:
      "No jitters. No crash. Just the clean, steady edge you need to stay sharp through back-to-back commitments.",
    highlight: "Clean and steady.",
  },
  {
    icon: Zap,
    title: "Instant Boost",
    description:
      "Sip and go. Works fast, fits in your pocket, and needs zero preparation. Ready when you are.",
    highlight: "Zero prep, full effect.",
  },
];

export default function BenefitsSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="benefits"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-background"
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
            <span className="eyebrow">Why Booster</span>
            <span className="w-6 h-px bg-brand-green" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Engineered for{" "}
            <span className="text-brand-green">Your Demands</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Three pillars of performance. One compact sachet.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className={`transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 1) * 120}ms` }}
              >
                <div className="group relative p-8 rounded-2xl border border-border bg-card hover:border-brand-green/30 hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
                  {/* Icon */}
                  <div
                    className="w-13 h-13 rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center mb-6 group-hover:bg-brand-green group-hover:border-brand-green transition-all duration-300 flex-shrink-0"
                    style={{ width: "52px", height: "52px" }}
                  >
                    <Icon
                      size={22}
                      className="text-brand-green group-hover:text-white transition-colors duration-300"
                    />
                  </div>

                  <h3 className="text-[1.125rem] font-bold text-foreground mb-3 leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm flex-1 mb-5">
                    {benefit.description}
                  </p>

                  {/* Highlight tag */}
                  <span
                    className="self-start text-[0.7rem] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-full"
                    style={{
                      background: "oklch(0.33 0.13 145 / 0.1)",
                      color: "oklch(0.33 0.13 145)",
                      border: "1px solid oklch(0.33 0.13 145 / 0.2)",
                    }}
                  >
                    {benefit.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
