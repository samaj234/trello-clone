import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Does Trello offer a Premium free trial?",
    a: "Yes. All users can enroll their Workspace in a free trial of Trello Premium, gaining access to unlimited boards, automation, and views like Timeline and Dashboard.",
  },
  {
    q: "Do you offer any discounted plans?",
    a: "Yes â€” Trello offers both a non-profit community discount and an education discount for qualifying organizations.",
  },
  {
    q: "What payment methods do you accept?",
    a: "You can purchase a monthly or annual Standard or Premium subscription with any major credit card. Enterprise customers have additional options â€” contact sales to learn more.",
  },
  {
    q: "How do I cancel my Trello Standard or Premium subscription?",
    a: "You can downgrade at any time. Your Workspace keeps its paid features until the end of the prepaid period, after which it becomes a free Workspace limited to 10 boards.",
  },
  {
    q: "How are users counted towards billing?",
    a: "Any member added to a Workspace, or any guest who belongs to more than one board in that Workspace, counts as a billable member.",
  },
  {
    q: "Is there an on-premises version of Trello?",
    a: "Trello is a cloud-only product, accessible via the web, desktop, and mobile apps.",
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-black/10 py-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="font-semibold text-[#172b4d]">{q}</span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-[#44546f] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && <p className="mt-3 text-sm leading-relaxed text-[#44546f]">{a}</p>}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="bg-[#f7f8f9] px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-6 text-2xl font-bold text-[#172b4d]">
          Frequently asked questions
        </h2>
        <div>
          {FAQS.map((f) => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}