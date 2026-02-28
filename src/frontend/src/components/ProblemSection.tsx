import { Clock, TrendingUp, Zap } from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const problems = [
  {
    icon: Clock,
    title: "Long Workdays",
    description:
      "Back-to-back meetings drain your focus before noon. The afternoon slump hits hard when you can least afford it.",
  },
  {
    icon: TrendingUp,
    title: "High-Intensity Schedules",
    description:
      "When every hour counts, there's no room for a slump. High performers need consistent output — not peaks and valleys.",
  },
  {
    icon: Zap,
    title: "Steady Performance",
    description:
      "You need sustained energy, not spikes and crashes. The difference between good and exceptional is in how you hold steady.",
  },
];

export default function ProblemSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="problem"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-brand-dark-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header — left-aligned, editorial */}
        <div
          className={`max-w-2xl mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <span
              className="w-6 h-px"
              style={{ background: "oklch(0.50 0.11 145)" }}
            />
            <span className="eyebrow" style={{ color: "oklch(0.50 0.11 145)" }}>
              The Problem
            </span>
          </div>
          <h2 className="text-4xl sm:text-[2.75rem] lg:text-5xl font-bold text-white leading-[1.05]">
            Demanding Hours Shouldn't
            <br />
            Mean{" "}
            <span
              style={{ color: "oklch(0.50 0.11 145)", fontStyle: "italic" }}
            >
              Energy Crashes.
            </span>
          </h2>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className={`transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div
                  className="group p-7 rounded-2xl transition-all duration-300 h-full"
                  style={{
                    background: "oklch(1 0 0 / 0.04)",
                    border: "1px solid oklch(1 0 0 / 0.08)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background =
                      "oklch(1 0 0 / 0.07)";
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "oklch(0.33 0.13 145 / 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background =
                      "oklch(1 0 0 / 0.04)";
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "oklch(1 0 0 / 0.08)";
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{
                      background: "oklch(0.33 0.13 145 / 0.2)",
                      border: "1px solid oklch(0.33 0.13 145 / 0.3)",
                    }}
                  >
                    <Icon size={20} style={{ color: "oklch(0.50 0.11 145)" }} />
                  </div>
                  <h3 className="text-[1.0625rem] font-semibold text-white mb-2.5 leading-snug">
                    {problem.title}
                  </h3>
                  <p
                    className="leading-relaxed text-sm"
                    style={{ color: "oklch(1 0 0 / 0.55)" }}
                  >
                    {problem.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom callout */}
        <div
          className={`mt-10 p-6 rounded-2xl transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{
            background: "oklch(0.33 0.13 145 / 0.12)",
            border: "1px solid oklch(0.33 0.13 145 / 0.25)",
          }}
        >
          <p
            className="text-center text-base font-medium"
            style={{ color: "oklch(1 0 0 / 0.75)" }}
          >
            There's a better way to power through demanding hours.{" "}
            <span
              className="font-semibold"
              style={{ color: "oklch(0.50 0.11 145)" }}
            >
              Booster is built for exactly this.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
