import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Percent,
  RotateCcw,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useSubscribeEmail } from "../hooks/useQueries";

const features = [
  { icon: Truck, label: "Free delivery on every order" },
  { icon: Percent, label: "10% off every pack" },
  { icon: RotateCcw, label: "Skip or cancel anytime" },
];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function SubscriptionSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { mutate: subscribeEmail, isPending } = useSubscribeEmail();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    subscribeEmail(trimmed, {
      onSuccess: (message) => {
        setSubmitted(true);
        toast.success(
          message || "You're subscribed! Welcome to the WellCore family.",
        );
      },
      onError: (err) => {
        toast.error(err.message || "Something went wrong. Please try again.");
      },
    });
  };

  return (
    <section
      id="subscription"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="w-6 h-px bg-brand-green" />
              <span className="eyebrow">Subscribe</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              Make It a Routine.
              <br />
              <span className="text-brand-green">Save More.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Consistency is the real edge. Subscribe to WellCore Booster and
              make high performance your default — not a special occasion.
              Delivered on your schedule, at a price that respects your
              commitment.
            </p>

            {/* Feature list */}
            <ul className="space-y-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-brand-green" />
                    </div>
                    <span className="text-foreground font-medium text-sm">
                      {feature.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Subscription form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-brand-dark-section rounded-3xl p-8 lg:p-10 border border-white/10">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-brand-green/20 border border-brand-green/30 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2
                      size={28}
                      className="text-brand-green-light"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    You're In!
                  </h3>
                  <p className="text-white/60 text-sm">
                    Welcome to the WellCore family. We'll be in touch with your
                    subscription details shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">
                      Subscribe & Save
                    </h3>
                    <p className="text-white/60 text-sm">
                      Join thousands of high performers. Cancel anytime.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="sub-email"
                        className="block text-sm font-medium text-white/80 mb-2"
                      >
                        Email address
                      </label>
                      <Input
                        id="sub-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-brand-green focus:ring-brand-green h-11"
                        disabled={isPending}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isPending || !email.trim()}
                      className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-semibold h-11 shadow-green transition-all duration-200 group"
                    >
                      {isPending ? (
                        <>
                          <Loader2 size={16} className="mr-2 animate-spin" />
                          Subscribing...
                        </>
                      ) : (
                        <>
                          Subscribe & Save
                          <ArrowRight
                            size={16}
                            className="ml-2 group-hover:translate-x-1 transition-transform"
                          />
                        </>
                      )}
                    </Button>
                  </form>

                  <p className="text-white/30 text-xs mt-4 text-center">
                    No spam. Unsubscribe at any time. By subscribing you agree
                    to our Privacy Policy.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
