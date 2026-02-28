import { BookOpen, Briefcase, Heart } from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const personas = [
  {
    icon: Briefcase,
    label: "Corporate Professional",
    description: "Powering through back-to-back meetings and deadlines",
  },
  {
    icon: BookOpen,
    label: "Student",
    description: "Staying focused through long study and exam sessions",
  },
  {
    icon: Heart,
    label: "Health-Conscious",
    description: "Clean performance without compromising wellness goals",
  },
];

export default function LifestyleSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-0 relative overflow-hidden"
    >
      {/* Full-width lifestyle image */}
      <div className="relative">
        <img
          src="/assets/generated/lifestyle-personas.dim_1200x600.jpg"
          alt="WellCore Booster lifestyle — corporate professional, student, health-conscious individual"
          className="w-full object-cover h-[40vh] sm:h-[50vh] lg:h-[60vh]"
          loading="lazy"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        {/* Center overlay text */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-px bg-white/60" />
            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-white/70">
              Built for you
            </span>
            <span className="w-6 h-px bg-white/60" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-2xl">
            Built for Performance
            <br />
            <span className="text-brand-green-light">in Motion.</span>
          </h2>
        </div>
      </div>

      {/* Persona cards below image */}
      <div className="bg-brand-dark-section py-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-4">
            {personas.map((persona, index) => {
              const Icon = persona.icon;
              return (
                <div
                  key={persona.label}
                  className={`transition-all duration-700 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 120}ms` }}
                >
                  <div className="flex items-center gap-4 p-5 rounded-xl border border-white/10 bg-white/5">
                    <div className="w-10 h-10 rounded-full bg-brand-green/20 border border-brand-green/30 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-brand-green-light" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {persona.label}
                      </div>
                      <div className="text-xs text-white/50 mt-0.5">
                        {persona.description}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
