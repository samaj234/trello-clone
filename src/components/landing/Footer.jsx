import { LayoutGrid } from "lucide-react";
import { Instagram, Facebook, Linkedin, Twitter, Youtube } from "lucide-react";

export function CTABanner({ onSignup }) {
  return (
    <section className="bg-[#0c66e4] px-6 py-14 text-center text-white">
      <h2 className="mb-2 text-2xl font-bold">Sign up - it's free!</h2>
      <p className="mb-6 text-sm text-white/80">No credit card required.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSignup();
        }}
        className="mx-auto flex max-w-md overflow-hidden rounded-md"
      >
        <input
          type="email"
          placeholder="Email address"
          className="flex-1 px-3 py-2.5 text-sm text-[#172b4d] outline-none"
        />
        <button
          type="submit"
          className="bg-[#172b4d] px-5 py-2.5 text-sm font-semibold hover:bg-[#0c1a30]"
        >
          Sign up
        </button>
      </form>
    </section>
  );
}

const FOOTER_LINKS = [
  { title: "About Trello", desc: "What's behind the boards." },
  { title: "Jobs", desc: "Learn about open roles." },
  { title: "Apps", desc: "Get Trello on desktop or mobile." },
  { title: "Contact us", desc: "Need anything? Get in touch." },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center gap-1.5 text-[#0c66e4]">
          <LayoutGrid size={20} strokeWidth={2.4} />
          <span className="text-lg font-bold">Trello</span>
        </div>
        <div className="mb-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {FOOTER_LINKS.map((l) => (
            <div key={l.title}>
              <p className="mb-1 text-sm font-semibold text-[#172b4d]">{l.title}</p>
              <p className="text-xs text-[#626f86]">{l.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-6 text-xs text-[#626f86]">
          <p>Copyright &copy; {new Date().getFullYear()} â€” a Trello-style clone project</p>
          <div className="flex items-center gap-3">
            <Instagram size={16} />
            <Facebook size={16} />
            <Linkedin size={16} />
            <Twitter size={16} />
            <Youtube size={16} />
          </div>
        </div>
      </div>
    </footer>
  );
}