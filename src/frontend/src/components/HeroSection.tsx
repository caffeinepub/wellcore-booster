import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const text = textRef.current;
    const img = imageRef.current;
    if (!text || !img) return;

    [text, img].forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      setTimeout(() => {
        el.style.transition =
          "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, i * 150);
    });
  }, []);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background hero-grain">
      {/* FIX 3: Stronger, more intentional background atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 75% 40%, oklch(0.33 0.13 145 / 0.09) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 15% 65%, oklch(0.33 0.13 145 / 0.06) 0%, transparent 60%)
          `,
        }}
      />

      {/* Dot-grid atmosphere — more visible */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle, oklch(0.15 0.015 250 / 0.12) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Left: Text content */}
          <div ref={textRef} className="order-2 lg:order-1">
            {/* FIX 1: Eyebrow — sharper, smaller, higher contrast */}
            <div className="inline-flex items-center gap-3 mb-7">
              <span className="w-6 h-px bg-brand-green" />
              <span className="eyebrow text-brand-green tracking-[0.18em]">
                WellCore Booster
              </span>
            </div>

            {/* FIX 1: h1 — tighter tracking, stronger weight, larger, editorial */}
            <h1 className="text-[3.5rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] tracking-[-0.04em] font-extrabold text-foreground mb-7">
              Performance
              <br />
              <span
                className="text-brand-green"
                style={{ fontStyle: "italic", fontWeight: 800 }}
              >
                Without
              </span>
              <br />
              Preparation.
            </h1>

            {/* FIX 1: Subhead — larger, better contrast, not muted-foreground */}
            <p
              className="text-lg sm:text-xl leading-[1.65] mb-10 max-w-[440px]"
              style={{ color: "oklch(0.38 0.015 250)" }}
            >
              An extract-based sip-and-go shot engineered for demanding hours.
              No shaker. No prep. Just performance.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <Button
                onClick={() => handleScroll("#pricing")}
                className="bg-brand-green hover:bg-brand-green-dark text-white font-semibold h-13 px-8 text-[0.9375rem] shadow-green hover:shadow-green-lg transition-all duration-200 group rounded-xl"
                style={{ height: "52px" }}
              >
                Shop Now
                <ArrowRight
                  size={15}
                  className="ml-2 group-hover:translate-x-1 transition-transform duration-200"
                />
              </Button>
              <Button
                variant="outline"
                onClick={() => handleScroll("#benefits")}
                className="h-[52px] px-8 text-[0.9375rem] font-semibold border-2 border-foreground/15 text-foreground hover:border-brand-green hover:bg-brand-green/5 transition-all duration-200 rounded-xl"
              >
                Explore Booster
              </Button>
            </div>

            {/* FIX 1: Trust stats — display weight, tabular nums, stronger hierarchy */}
            <div className="flex items-stretch gap-0 mt-12 pt-10 border-t border-border">
              {[
                { value: "5K+", label: "Active Users" },
                { value: "4.8★", label: "Avg. Rating" },
                { value: "0g", label: "Added Sugar" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-stretch gap-0">
                  {i > 0 && (
                    <div className="w-px bg-border mx-6 self-stretch" />
                  )}
                  <div>
                    <div
                      className="stat-number text-[1.75rem] leading-none mb-1.5"
                      style={{ color: "oklch(0.33 0.13 145)" }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-[0.7rem] font-semibold tracking-[0.1em] uppercase"
                      style={{ color: "oklch(0.55 0.012 250)" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product image */}
          <div
            ref={imageRef}
            className="order-1 lg:order-2 flex justify-center items-center relative min-h-[360px]"
          >
            {/* FIX 3: Stronger glow — visible and atmospheric */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden
            >
              <div
                className="w-80 h-80 rounded-full blur-[80px]"
                style={{ backgroundColor: "oklch(0.33 0.13 145 / 0.25)" }}
              />
            </div>
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden
              style={{ transform: "translate(20%, -15%)" }}
            >
              <div
                className="w-48 h-48 rounded-full blur-[60px]"
                style={{ backgroundColor: "oklch(0.52 0.1 145 / 0.12)" }}
              />
            </div>

            {/* Product image — float animation */}
            <div
              className="relative z-10"
              style={{
                animation:
                  "float 5s cubic-bezier(0.45,0.05,0.55,0.95) infinite",
              }}
            >
              <img
                src="/assets/generated/booster-sachet.dim_600x800.png"
                alt="WellCore Booster performance shot sachet"
                className="w-60 sm:w-72 lg:w-[22rem] h-auto object-contain"
                style={{
                  filter:
                    "drop-shadow(0 32px 48px oklch(0.15 0.015 250 / 0.22))",
                }}
                loading="eager"
              />
            </div>

            {/* FIX 3: Floating badges — sharper elevation, bolder text */}
            <div
              className="absolute top-6 right-2 lg:right-0 z-20 rounded-2xl px-4 py-3.5"
              style={{
                background: "oklch(1 0 0)",
                boxShadow:
                  "0 8px 24px oklch(0.15 0.015 250 / 0.14), 0 1px 4px oklch(0.15 0.015 250 / 0.08)",
                border: "1px solid oklch(0.91 0.006 100)",
              }}
            >
              <div
                className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase mb-0.5"
                style={{ color: "oklch(0.55 0.012 250)" }}
              >
                Extract-based
              </div>
              <div
                className="text-sm font-bold"
                style={{ color: "oklch(0.15 0.015 250)" }}
              >
                Single-serve shot
              </div>
            </div>

            <div
              className="absolute bottom-6 left-2 lg:left-0 z-20 rounded-2xl px-4 py-3.5"
              style={{
                background: "oklch(0.33 0.13 145)",
                boxShadow: "0 8px 28px oklch(0.33 0.13 145 / 0.45)",
              }}
            >
              <div className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase text-white/70 mb-0.5">
                Per sachet
              </div>
              <div className="text-sm font-bold text-white">Only ₹57</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => handleScroll("#problem")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-colors cursor-pointer bg-transparent border-none"
        style={{ color: "oklch(0.62 0.008 250)" }}
        aria-label="Scroll down"
      >
        <span className="text-[0.65rem] tracking-[0.2em] uppercase font-semibold">
          Scroll
        </span>
        <ChevronDown size={15} className="animate-bounce" />
      </button>
    </section>
  );
}
