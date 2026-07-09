import { useState, lazy, Suspense } from "react";
import LandingPage from "./pages/LandingPage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";

const BoardPage = lazy(() => import("./pages/BoardPage.jsx"));

export default function App() {
  const [screen, setScreen] = useState("landing");
  // screens: "landing" | "pricing" | "login" | "signup" | "app"

  if (screen === "app") {
    return (
      <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center text-[#626f86]">
            Loading…
          </div>
        }
      >
        <BoardPage onExit={() => setScreen("landing")} />
      </Suspense>
    );
  }

  if (screen === "pricing") {
    return (
      <PricingPage
        onEnterApp={() => setScreen("login")}
        onGoLanding={() => setScreen("landing")}
      />
    );
  }

  if (screen === "login") {
    return (
      <LoginPage
        onLoginSuccess={() => setScreen("app")}
        onGoSignup={() => setScreen("signup")}
        onGoLanding={() => setScreen("landing")}
      />
    );
  }

  if (screen === "signup") {
    return (
      <SignupPage
        onSignupSuccess={() => setScreen("app")}
        onGoLogin={() => setScreen("login")}
        onGoLanding={() => setScreen("landing")}
      />
    );
  }

  return (
    <LandingPage
      onEnterApp={() => setScreen("signup")}
      onGoLogin={() => setScreen("login")}
      onGoPricing={() => setScreen("pricing")}
    />
  );
}