import { CheckCircle, Clock, Droplets, Package } from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const steps = [
  {
    number: "01",
    icon: Package,
    title: "Pocket-Sized",
    description:
      "Fits in your shirt pocket, bag, or desk drawer. Always within reach.",
  },
  {
    number: "02",
    icon: Droplets,
    title: "Instant Mix",
    description: "Mix with water or sip directly. Your choice, your way.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "No Prep",
    description: "No shaker, no blender, no fuss. Open, sip, done.",
  },
  {
    number: "04",
    icon: Clock,
    title: "Anytime",
    description: "Morning, afternoon, before a meeting — whenever you need it.",
  },
];

export default function HowItWorksSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="how-it-works"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-secondary"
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
            <span className="eyebrow">Simple Process</span>
            <span className="w-6 h-px bg-brand-green" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Four Steps. <span className="text-brand-green">Zero Friction.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Performance shouldn't require a ritual. Booster fits into your life
            as it is.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;
            return (
              <div
                key={step.number}
                className={`relative transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 1) * 120}ms` }}
              >
                {/* Connector line — desktop only, not on last item */}
                {!isLast && (
                  <div
                    className="hidden lg:block absolute top-7 left-[calc(50%+2.5rem)] right-0 h-px z-10"
                    style={{
                      background:
                        "linear-gradient(to right, oklch(0.33 0.13 145 / 0.4), oklch(0.33 0.13 145 / 0.08))",
                    }}
                    aria-hidden
                  />
                )}

                <div className="group flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-border hover:border-brand-green/30 hover:shadow-card transition-all duration-300">
                  {/* Step icon + number badge */}
                  <div className="relative mb-5">
                    <div className="w-14 h-14 rounded-full bg-brand-green/10 border-2 border-brand-green/20 flex items-center justify-center group-hover:bg-brand-green group-hover:border-brand-green transition-all duration-300">
                      <Icon
                        size={21}
                        className="text-brand-green group-hover:text-white transition-colors duration-300"
                      />
                    </div>
                    <span
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center"
                      style={{ background: "oklch(0.33 0.13 145)" }}
                    >
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="text-[0.9375rem] font-bold text-foreground mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="text-sm font-medium"
            style={{ color: "oklch(0.55 0.012 250)" }}
          >
            From sachet to performance in under 30 seconds.
          </p>
        </div>
      </div>
    </section>
  );
}
