import { useState } from "react";
import AuthCard from "../components/auth/AuthCard.jsx";
import SocialButtons from "../components/auth/SocialButtons.jsx";

export default function LoginPage({ onLoginSuccess, onGoSignup, onGoLanding }) {
  const [step, setStep] = useState("email"); // "email" | "password"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitEmail = (e) => {
    e.preventDefault();
    if (email.trim()) setStep("password");
  };

  const submitPassword = (e) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <AuthCard>
      <h1 className="mb-6 text-center text-xl font-semibold text-[#172b4d]">
        Log in to continue
      </h1>

      {step === "email" ? (
        <>
          <form onSubmit={submitEmail} className="mb-4">
            <label className="mb-1 block text-sm font-medium text-[#172b4d]">
              Email address
            </label>
            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mb-4 w-full rounded-md border border-[#dcdfe4] px-3 py-2.5 text-sm outline-none focus:border-[#0c66e4] focus:ring-1 focus:ring-[#0c66e4]"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-[#0c66e4] py-2.5 text-sm font-semibold text-white hover:bg-[#0055cc]"
            >
              Continue
            </button>
          </form>

          <div className="mb-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#dcdfe4]" />
            <span className="text-xs text-[#7a869a]">or</span>
            <div className="h-px flex-1 bg-[#dcdfe4]" />
          </div>

          <SocialButtons />
        </>
      ) : (
        <form onSubmit={submitPassword}>
          <p className="mb-4 text-sm text-[#44546f]">
            Logging in as <span className="font-semibold text-[#172b4d]">{email}</span>{" "}
            <button
              type="button"
              onClick={() => setStep("email")}
              className="text-[#0c66e4] hover:underline"
            >
              (change)
            </button>
          </p>
          <label className="mb-1 block text-sm font-medium text-[#172b4d]">
            Password
          </label>
          <input
            type="password"
            required
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="mb-2 w-full rounded-md border border-[#dcdfe4] px-3 py-2.5 text-sm outline-none focus:border-[#0c66e4] focus:ring-1 focus:ring-[#0c66e4]"
          />
          <div className="mb-4 text-right">
            <button type="button" className="text-xs text-[#0c66e4] hover:underline">
              Forgot password?
            </button>
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-[#0c66e4] py-2.5 text-sm font-semibold text-white hover:bg-[#0055cc]"
          >
            Log in
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-[#44546f]">
        Don&apos;t have an account?{" "}
        <button onClick={onGoSignup} className="font-semibold text-[#0c66e4] hover:underline">
          Sign up
        </button>
      </p>

      <p className="mt-4 text-center">
        <button onClick={onGoLanding} className="text-xs text-[#7a869a] hover:underline">
          &larr; Back to Trello
        </button>
      </p>
    </AuthCard>
  );
}