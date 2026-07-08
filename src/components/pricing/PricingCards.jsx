import { useState } from "react";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    sub: "USD",
    billing: "Free for up to 10 collaborators per Workspace",
    desc: "Capture your to-dos, get organized, and get things done.",
    cta: "Get started",
    ctaStyle: "outline",
    included: [
      "Unlimited cards",
      "Up to 10 boards per Workspace",
      "Quick capture from email, Slack, and Teams",
      "Inbox",
      "Unlimited Power-Ups per board",
      "Unlimited storage (10MB/file)",
      "Custom backgrounds & stickers",
      "Unlimited activity log",
      "Assignee and due dates",
      "iOS and Android mobile apps",
      "2-factor authentication",
    ],
  },
  {
    name: "Standard",
    price: "$5",
    sub: "USD",
    billing: "Per user/month if billed annually ($6 billed monthly)",
    desc: "Get more done with unlimited boards, card mirroring, and more automation.",
    cta: "Sign up now",
    ctaStyle: "outline",
    included: [
      "Everything in Free, plus:",
      "Unlimited boards",
      "AI-powered quick capture",
      "Planner",
      "Advanced checklists",
      "Card mirroring",
      "Custom Fields",
      "List colors",
      "Collapsible lists",
      "Unlimited storage (250MB/file)",
      "Single board guests",
      "Saved searches",
    ],
  },
  {
    name: "Premium",
    price: "$10",
    sub: "USD",
    billing: "Per user/month if billed annually ($12.50 billed monthly)",
    desc: "Add AI and admin controls to your toolkit, plus more perspective with views.",
    cta: "Try for free",
    ctaStyle: "solid",
    featured: true,
    included: [
      "Everything in Standard, plus:",
      "AI",
      "Views: Calendar, Timeline, Table, Dashboard, Map",
      "Workspace views: Table and Calendar",
      "Unlimited Workspace command runs",
      "Admin and security features",
      "Workspace-level templates",
      "Collections",
      "Observers",
      "Simple data export",
    ],
  },
  {
    name: "Enterprise",
    price: "$17.50",
    sub: "USD",
    billing: "Per user/month, billed annually ($210.00 annual price per user)",
    desc: "Enterprise-grade security and controls, plus 24/7 Enterprise Admin support.",
    cta: "Contact sales",
    ctaStyle: "outline",
    included: [
      "Everything in Premium, plus:",
      "Unlimited Workspaces",
      "Organization-wide permissions",
      "Organization-visible boards",
      "Public board management",
      "Multi-board guests",
      "Attachment permissions",
      "Power-Up administration",
      "Free SSO and user provisioning",
    ],
  },
];

function PlanCard({ plan }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`flex flex-col rounded-xl border p-6 ${
        plan.featured ? "border-2 border-[#579dff] shadow-lg" : "border-black/10"
      }`}
    >
      <p className="mb-4 text-sm font-bold uppercase tracking-wide text-[#172b4d]">
        {plan.name}
      </p>
      <div className="mb-1 flex items-end gap-1">
        <span className="text-2xl font-semibold text-[#172b4d]">$</span>
        <span className="text-5xl font-extrabold leading-none text-[#172b4d]">
          {plan.price.replace("$", "")}
        </span>
        <span className="mb-1 text-sm font-medium text-[#44546f]">{plan.sub}</span>
      </div>
      <p className="mb-4 text-xs leading-snug text-[#626f86]">{plan.billing}</p>
      <p className="mb-6 min-h-[48px] text-sm leading-snug text-[#172b4d]">{plan.desc}</p>

      <button
        className={`mb-4 rounded-md px-4 py-2 text-sm font-semibold ${
          plan.ctaStyle === "solid"
            ? "bg-[#579dff] text-[#1d2125] hover:bg-[#85b8ff]"
            : "border border-[#0c66e4] text-[#0c66e4] hover:bg-[#e9f2ff]"
        }`}
      >
        {plan.cta}
      </button>

      <button
        onClick={() => setExpanded((e) => !e)}
        className="mb-2 text-left text-sm font-semibold text-[#0c66e4] hover:underline"
      >
        {expanded ? "Hide details" : "See what's included"}
      </button>

      {expanded && (
        <ul className="mt-2 space-y-2 border-t border-black/5 pt-4">
          {plan.included.map((f) =>
            f.startsWith("Everything") ? (
              <li key={f} className="text-xs font-semibold italic text-[#44546f]">
                {f}
              </li>
            ) : (
              <li key={f} className="flex items-start gap-2 text-xs text-[#44546f]">
                <Check size={14} className="mt-0.5 flex-shrink-0 text-[#1f845a]" />
                {f}
              </li>
            )
          )}
        </ul>
      )}
    </div>
  );
}

export default function PricingCards() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}