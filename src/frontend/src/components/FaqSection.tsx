import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import type { Faq } from "../backend.d.ts";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useGetFaqs } from "../hooks/useQueries";

const FALLBACK_FAQS: Faq[] = [
  {
    question: "What is WellCore Booster made of?",
    answer:
      "Booster is an extract-based performance shot formulated with clinically studied natural extracts. It contains no added sugar, artificial colors, or excessive stimulants. Full ingredient transparency is available on the packaging.",
  },
  {
    question: "When should I take Booster?",
    answer:
      "Booster is designed for whenever you need sustained focus and energy — morning before work, before an important meeting, during a long study session, or as a pre-workout. It's versatile enough to fit any routine.",
  },
  {
    question: "How quickly does Booster work?",
    answer:
      "Most users report noticeable effects within 15–30 minutes of consumption. The extract-based formula is designed for fast absorption and sustained release, avoiding sharp spikes.",
  },
  {
    question: "Is Booster safe for daily use?",
    answer:
      "Yes. Booster is formulated for daily use as part of a healthy routine. However, we recommend not exceeding the recommended daily serving and consulting a healthcare professional if you have specific medical conditions.",
  },
  {
    question: "What's the difference between the bundle packs?",
    answer:
      "Single sachets are perfect for trying Booster for the first time. Pack of 5 gives you a week's supply with a 10% value advantage. Pack of 10 is ideal for consistent performers who want maximum savings.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We stand behind our product. If you're not satisfied within 7 days of your first purchase, contact us at support@wellcore.in and we'll make it right.",
  },
];

function FaqSkeleton() {
  return (
    <div className="space-y-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="rounded-xl border border-border p-5">
          <Skeleton className="h-4 w-3/4 mb-2" />
          <Skeleton className="h-3 w-full mb-1" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      ))}
    </div>
  );
}

export default function FaqSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const { data: faqs, isLoading } = useGetFaqs();

  const displayFaqs = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQS;

  return (
    <section
      id="faq"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-secondary"
    >
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-5 justify-center">
            <span className="w-6 h-px bg-brand-green" />
            <span className="eyebrow">FAQs</span>
            <span className="w-6 h-px bg-brand-green" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Common <span className="text-brand-green">Questions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know before starting your routine.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {isLoading ? (
            <FaqSkeleton />
          ) : (
            <Accordion type="single" collapsible className="space-y-2">
              {displayFaqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="border border-border rounded-xl bg-card px-5 data-[state=open]:border-brand-green/30 data-[state=open]:bg-brand-green/5 transition-all duration-200"
                >
                  <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline py-5 text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>

        {/* Contact nudge */}
        <div
          className={`mt-10 text-center transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-muted-foreground text-sm">
            Still have questions?{" "}
            <a
              href="mailto:support@wellcore.in"
              className="text-brand-green font-semibold hover:underline"
            >
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
