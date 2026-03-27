import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MetricsStrip from "@/components/MetricsStrip";
import FeatureGrid from "@/components/FeatureGrid";
import HowItWorks from "@/components/HowItWorks";
import TrustSection from "@/components/TrustSection";
import DeepDive from "@/components/DeepDive";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#04040f] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <MetricsStrip />
      <FeatureGrid />
      <HowItWorks />
      <TrustSection />
      <DeepDive />
      <CTASection />
      <Footer />
    </main>
  );
}
