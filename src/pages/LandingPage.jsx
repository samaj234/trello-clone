import LandingHeader from "../components/landing/LandingHeader.jsx";
import Hero from "../components/landing/Hero.jsx";
import Features from "../components/landing/Features.jsx";
import Solutions from "../components/landing/Solutions.jsx";
import Testimonials from "../components/landing/Testimonials.jsx";
import Footer, { CTABanner } from "../components/landing/Footer.jsx";

export default function LandingPage({ onEnterApp, onGoLogin, onGoPricing }) {
  return (
    <div className="min-h-screen bg-white">
      <LandingHeader
        onSignup={onEnterApp}
        onLogin={onGoLogin}
        onLogoClick={() => {}}
        onGoPricing={onGoPricing}
      />
      <Hero onSignup={onEnterApp} />
      <div id="features"><Features /></div>
      <div id="solutions"><Solutions /></div>
      <div id="pricing"><Testimonials /></div>
      <CTABanner onSignup={onEnterApp} />
      <Footer />
    </div>
  );
}