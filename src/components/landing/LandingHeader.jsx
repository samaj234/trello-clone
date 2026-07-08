import { useState, useRef } from "react";
import {
  LayoutGrid, ChevronDown, Inbox, Calendar, Zap, Plug, LayoutTemplate, Settings,
  Megaphone, ClipboardList, Code, Pencil, Rocket, Globe,
  Gem, Star, Building2, BookOpen, Home, Video, MessageSquare, Code2, HelpCircle,
} from "lucide-react";
import MegaMenu from "./MegaMenu.jsx";

const MENUS = {
  Features: {
    heading: "Explore the features that help your team succeed",
    items: [
      { icon: Inbox, title: "Inbox", desc: "Capture every vital detail from emails, Slack, and more directly into your Trello Inbox." },
      { icon: Calendar, title: "Planner", desc: "Sync your calendar and allocate focused time slots to boost productivity." },
      { icon: Zap, title: "Automation", desc: "Automate tasks and workflows with Trello." },
      { icon: Plug, title: "Power-Ups", desc: "Power up your teams by linking their favorite tools with Trello plugins." },
      { icon: LayoutTemplate, title: "Templates", desc: "Give your team a blueprint for success with easy-to-use templates from industry leaders and the Trello community.", highlight: "pink" },
      { icon: Settings, title: "Integrations", desc: "Find the apps your team is already using or discover new ways to get work done in Trello." },
    ],
    panel: {
      title: "Meet Trello",
      desc: "Trello makes it easy for your team to get work done. No matter the project, workflow, or type of team, Trello can help keep things organized. It's simple: sign up, create a board, and you're off! Productivity awaits.",
      cta: "Check out Trello",
    },
  },
  Solutions: {
    heading: "Take a page out of these pre-built Trello playbooks designed for all teams",
    items: [
      { icon: Megaphone, title: "Marketing teams", desc: "Whether launching a new product, campaign, or creating content, Trello helps marketing teams succeed." },
      { icon: ClipboardList, title: "Product management", desc: "Use Trello's management boards and roadmap features to simplify complex projects and processes." },
      { icon: Code, title: "Engineering teams", desc: "Ship more code, faster, and give your developers the freedom to be more agile with Trello." },
      { icon: Pencil, title: "Design teams", desc: "Empower your design teams by using Trello to streamline creative requests and cross-team collaboration." },
      { icon: Rocket, title: "Startups", desc: "From hitting revenue goals to managing workflows, small businesses thrive with Trello." },
      { icon: Globe, title: "Remote teams", desc: "Keep your remote team connected and motivated, no matter where they're located." },
    ],
    panel: {
      title: "Our product in action",
      items: [
        { title: "Use case: Task management", desc: "Track progress of tasks in one place with a visual layout that adds structure to your to-dos." },
        { title: "Use case: Resource hub", desc: "Save hours when you give teams a well-designed hub to find information quickly." },
        { title: "Use case: Project management", desc: "Keep projects organized, deadlines on track, and teammates aligned with Trello." },
      ],
      cta: "See all use cases",
    },
  },
  Plans: {
    heading: null,
    columns: 1,
    items: [
      { icon: Gem, title: "Standard", desc: "For teams that need to manage more work and scale collaboration." },
      { icon: Star, title: "Premium", desc: "Best for teams up to 100 that need to track multiple projects and visualize work in a variety of ways.", highlight: "pink" },
      { icon: Building2, title: "Enterprise", desc: "Everything your enterprise teams and admins need to manage projects." },
      { icon: Zap, title: "Free plan", desc: "For individuals or small teams looking to keep work organized.", highlight: "yellow", cta: "Take a tour of Trello" },
    ],
    panel: {
      title: "Compare plans & pricing",
      desc: "Whether you're a team of 2 or 2,000, Trello's flexible pricing model means you only pay for what you need.",
      cta: "View Trello pricing",
    },
  },
  Resources: {
    heading: "Learn & connect",
    items: [
      { icon: BookOpen, title: "Trello guide", desc: "Our easy-to-follow workflow guide takes you from project set-up to Trello expert in no time." },
      { icon: Home, title: "Remote work guide", desc: "The complete guide to setting up your team for remote work success." },
      { icon: Video, title: "Webinars", desc: "Enjoy free Trello webinars and become a productivity professional." },
      { icon: MessageSquare, title: "Customer stories", desc: "See how businesses have adopted Trello as a vital part of their workflow." },
      { icon: Code2, title: "Developers", desc: "The sky's the limit in what you can build for Trello users with a Power-Up.", highlight: "pink" },
      { icon: HelpCircle, title: "Help resources", desc: "Need help? Articles and FAQs to get you unstuck." },
    ],
    panel: {
      title: "Helping teams work better, together",
      desc: "Discover Trello use cases, productivity tips, best practices for team collaboration, and expert remote work advice.",
      cta: "Check out the Trello blog",
    },
  },
};

export default function LandingHeader({ onSignup, onLogin, onLogoClick, onGoPricing }) {
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimer = useRef(null);

  const openNow = (name) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(name);
  };

  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  return (
    <header className="relative z-40 border-b border-black/5 bg-white" onMouseLeave={closeSoon}>
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <button
            onClick={onLogoClick}
            className="flex flex-col items-start leading-tight text-[#0c66e4]"
          >
            <span className="text-[10px] font-bold tracking-wide">ATLASSIAN</span>
            <div className="flex items-center gap-1.5">
              <LayoutGrid size={22} strokeWidth={2.4} />
              <span className="text-xl font-bold text-[#172b4d]">Trello</span>
            </div>
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {Object.keys(MENUS).map((name) => (
              <button
                key={name}
                onMouseEnter={() => openNow(name)}
                onClick={() => setOpenMenu(openMenu === name ? null : name)}
                className={`flex items-center gap-1 rounded px-3 py-2 text-sm font-medium hover:bg-[#091e420f] ${
                  openMenu === name ? "text-[#0c66e4]" : "text-[#44546f]"
                }`}
              >
                {name}
                <ChevronDown size={14} />
              </button>
            ))}
            <button
              onMouseEnter={() => openNow(null)}
              onClick={() => {
                setOpenMenu(null);
                onGoPricing?.();
              }}
              className="rounded px-3 py-2 text-sm font-medium text-[#44546f] hover:bg-[#091e420f]"
            >
              Pricing
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onLogin} className="rounded px-4 py-2 text-sm font-semibold text-[#0c66e4] hover:bg-[#e9f2ff]">
            Log in
          </button>
          <button onClick={onSignup} className="rounded bg-[#0c66e4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0055cc]">
            Get Trello for free
          </button>
        </div>
      </div>

      {openMenu && (
        <div onMouseEnter={() => openNow(openMenu)}>
          <MegaMenu
            heading={MENUS[openMenu].heading}
            items={MENUS[openMenu].items}
            panel={MENUS[openMenu].panel}
            columns={MENUS[openMenu].columns || 2}
          />
        </div>
      )}
    </header>
  );
}