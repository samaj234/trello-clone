import LandingHeader from "../components/landing/LandingHeader.jsx";
import PricingHero from "../components/pricing/PricingHero.jsx";
import PricingCards from "../components/pricing/PricingCards.jsx";
import ComparisonTable from "../components/pricing/ComparisonTable.jsx";
import FAQ from "../components/pricing/FAQ.jsx";
import Footer from "../components/landing/Footer.jsx";

export default function PricingPage({ onEnterApp, onGoLanding }) {
  return (
    <div className="min-h-screen bg-white">
      <LandingHeader
        onSignup={onEnterApp}
        onLogin={onEnterApp}
        onLogoClick={onGoLanding}
        onGoPricing={() => {}}
      />
      <PricingHero />
      <PricingCards />
      <ComparisonTable />
      <FAQ />
      <Footer />
    </div>
  );
}