import { useState } from "react";
import LandingPage from "./pages/LandingPage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import BoardPage from "./pages/BoardPage.jsx";

export default function App() {
  const [screen, setScreen] = useState("landing"); // "landing" | "pricing" | "app"

  if (screen === "app") {
    return <BoardPage onExit={() => setScreen("landing")} />;
  }
  if (screen === "pricing") {
    return (
      <PricingPage
        onEnterApp={() => setScreen("app")}
        onGoLanding={() => setScreen("landing")}
      />
    );
  }
  return (
    <LandingPage
      onEnterApp={() => setScreen("app")}
      onGoPricing={() => setScreen("pricing")}
    />
  );
}