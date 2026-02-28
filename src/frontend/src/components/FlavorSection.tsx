import { motion } from "motion/react";

const FLAVORS = [
  {
    name: "Mulberry",
    descriptor: "Rich & Bold",
    image: "/assets/generated/booster-mulberry.dim_400x600.png",
    accent: "oklch(0.38 0.18 320)",
    bgTint: "oklch(0.97 0.02 320)",
    borderTint: "oklch(0.88 0.06 320)",
    textAccent: "oklch(0.32 0.16 320)",
    note: "Deep, complex berry notes with a smooth finish — for those who demand intensity with elegance.",
  },
  {
    name: "Lime",
    descriptor: "Crisp & Refreshing",
    image: "/assets/generated/booster-lime.dim_400x600.png",
    accent: "oklch(0.55 0.18 135)",
    bgTint: "oklch(0.97 0.02 135)",
    borderTint: "oklch(0.85 0.07 135)",
    textAccent: "oklch(0.35 0.14 135)",
    note: "Sharp citrus clarity that cuts through the noise — engineered for focus and freshness.",
  },
  {
    name: "Tender Coconut",
    descriptor: "Smooth & Subtle",
    image: "/assets/generated/booster-tender-coconut.dim_400x600.png",
    accent: "oklch(0.60 0.08 80)",
    bgTint: "oklch(0.97 0.015 80)",
    borderTint: "oklch(0.87 0.04 80)",
    textAccent: "oklch(0.42 0.07 80)",
    note: "Light tropical warmth with a naturally calming undertone — performance without the edge.",
  },
  {
    name: "Mango",
    descriptor: "Tropical & Energising",
    image: "/assets/generated/booster-mango.dim_400x600.png",
    accent: "oklch(0.68 0.18 60)",
    bgTint: "oklch(0.98 0.02 60)",
    borderTint: "oklch(0.88 0.07 60)",
    textAccent: "oklch(0.45 0.15 60)",
    note: "Sun-ripened golden sweetness packed into a shot — high energy, zero compromise.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const handleScrollToPricing = () => {
  const el = document.querySelector("#pricing");
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function FlavorSection() {
  return (
    <section
      id="flavours"
      className="py-24 lg:py-32 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-brand-green" />
            <span
              className="eyebrow tracking-[0.18em]"
              style={{ color: "oklch(0.33 0.13 145)" }}
            >
              Product Lines
            </span>
            <span className="w-6 h-px bg-brand-green" />
          </div>

          <h2 className="text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] leading-[1] tracking-[-0.035em] font-extrabold text-foreground mb-6">
            Four Flavours.{" "}
            <span className="italic" style={{ color: "oklch(0.33 0.13 145)" }}>
              One Formula.
            </span>
          </h2>

          <p
            className="text-lg leading-[1.65] max-w-[500px] mx-auto"
            style={{ color: "oklch(0.45 0.015 250)" }}
          >
            Every flavour is crafted from the same high-performance extract
            formula — just the taste changes.
          </p>
        </motion.div>

        {/* Flavor grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {FLAVORS.map((flavor) => (
            <motion.button
              key={flavor.name}
              type="button"
              variants={cardVariants}
              onClick={handleScrollToPricing}
              className="group relative flex flex-col items-center text-center rounded-2xl p-5 lg:p-6 cursor-pointer border transition-all duration-300 text-left w-full"
              style={{
                backgroundColor: flavor.bgTint,
                borderColor: flavor.borderTint,
              }}
              whileHover={{
                scale: 1.03,
                y: -6,
                boxShadow: `0 20px 48px ${flavor.accent}33`,
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              aria-label={`${flavor.name} — ${flavor.descriptor}. Click to shop.`}
            >
              {/* Sachet image */}
              <div className="relative w-full flex justify-center mb-5">
                <div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  aria-hidden
                >
                  <div
                    className="w-32 h-32 rounded-full blur-[40px] opacity-50 group-hover:opacity-80 transition-opacity duration-300"
                    style={{ backgroundColor: flavor.accent }}
                  />
                </div>
                <img
                  src={flavor.image}
                  alt={`WellCore Booster ${flavor.name} sachet`}
                  className="relative z-10 h-44 lg:h-52 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              {/* Flavor info */}
              <div className="w-full">
                {/* Descriptor pill */}
                <span
                  className="inline-block text-[0.65rem] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full mb-2"
                  style={{
                    backgroundColor: `${flavor.accent}1a`,
                    color: flavor.textAccent,
                  }}
                >
                  {flavor.descriptor}
                </span>

                <h3
                  className="text-xl lg:text-2xl font-extrabold tracking-tight mb-2"
                  style={{ color: "oklch(0.15 0.015 250)" }}
                >
                  {flavor.name}
                </h3>

                <p
                  className="text-[0.8125rem] leading-[1.55] hidden lg:block"
                  style={{ color: "oklch(0.50 0.012 250)" }}
                >
                  {flavor.note}
                </p>
              </div>

              {/* Hover CTA hint */}
              <div
                className="mt-4 text-[0.75rem] font-semibold tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1"
                style={{ color: flavor.textAccent }}
              >
                Shop Now
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  role="presentation"
                >
                  <path
                    d="M2 6h8M7 3l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Bottom tagline */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p
            className="text-sm font-medium tracking-wide"
            style={{ color: "oklch(0.62 0.008 250)" }}
          >
            Same extract formula. Different experience. All performance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
