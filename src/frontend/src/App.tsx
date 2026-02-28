import { Toaster } from "@/components/ui/sonner";
import BenefitsSection from "./components/BenefitsSection";
import FaqSection from "./components/FaqSection";
import FlavorSection from "./components/FlavorSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import HowItWorksSection from "./components/HowItWorksSection";
import LifestyleSection from "./components/LifestyleSection";
import Navbar from "./components/Navbar";
import PricingSection from "./components/PricingSection";
import ProblemSection from "./components/ProblemSection";
import SocialProofSection from "./components/SocialProofSection";
import SubscriptionSection from "./components/SubscriptionSection";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <BenefitsSection />
        <HowItWorksSection />
        <FlavorSection />
        <LifestyleSection />
        <PricingSection />
        <SocialProofSection />
        <SubscriptionSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
