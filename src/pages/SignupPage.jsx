import { useState } from "react";
import AuthCard from "../components/auth/AuthCard.jsx";
import SocialButtons from "../components/auth/SocialButtons.jsx";

export default function SignupPage({ onSignupSuccess, onGoLogin, onGoLanding }) {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState("email"); // "email" | "details"

  const submitEmail = (e) => {
    e.preventDefault();
    if (email.trim()) setStep("details");
  };

  const submitDetails = (e) => {
    e.preventDefault();
    onSignupSuccess();
  };

  return (
    <AuthCard>
      <h1 className="mb-1 text-center text-xl font-semibold text-[#172b4d]">
        Sign up to continue
      </h1>
      <p className="mb-6 text-center text-sm text-[#44546f]">
        Free forever. No credit card required.
      </p>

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
              Sign up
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
        <form onSubmit={submitDetails}>
          <p className="mb-4 text-sm text-[#44546f]">
            Signing up as <span className="font-semibold text-[#172b4d]">{email}</span>{" "}
            <button
              type="button"
              onClick={() => setStep("email")}
              className="text-[#0c66e4] hover:underline"
            >
              (change)
            </button>
          </p>

          <label className="mb-1 block text-sm font-medium text-[#172b4d]">Full name</label>
          <input
            type="text"
            required
            autoFocus
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jane Doe"
            className="mb-4 w-full rounded-md border border-[#dcdfe4] px-3 py-2.5 text-sm outline-none focus:border-[#0c66e4] focus:ring-1 focus:ring-[#0c66e4]"
          />

          <label className="mb-1 block text-sm font-medium text-[#172b4d]">
            Create password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            minLength={8}
            className="mb-4 w-full rounded-md border border-[#dcdfe4] px-3 py-2.5 text-sm outline-none focus:border-[#0c66e4] focus:ring-1 focus:ring-[#0c66e4]"
          />

          <p className="mb-4 text-xs leading-snug text-[#7a869a]">
            By signing up, you agree to the Trello-clone demo Terms of Service and Privacy Policy.
          </p>

          <button
            type="submit"
            className="w-full rounded-md bg-[#0c66e4] py-2.5 text-sm font-semibold text-white hover:bg-[#0055cc]"
          >
            Create account
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-[#44546f]">
        Already have an account?{" "}
        <button onClick={onGoLogin} className="font-semibold text-[#0c66e4] hover:underline">
          Log in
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