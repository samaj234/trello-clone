export const LABEL_COLORS = [
  { id: "green", hex: "#4bce97" },
  { id: "yellow", hex: "#e2b203" },
  { id: "orange", hex: "#faa53d" },
  { id: "red", hex: "#f87168" },
  { id: "purple", hex: "#9f8fef" },
  { id: "blue", hex: "#579dff" },
];

export const BOARD_BACKGROUNDS = [
  { id: "blue", css: "linear-gradient(135deg,#0079bf,#5067c5)" },
  { id: "orange", css: "linear-gradient(135deg,#d29034,#b04632)" },
  { id: "green", css: "linear-gradient(135deg,#519839,#2f6b2f)" },
  { id: "pink", css: "linear-gradient(135deg,#cd5a91,#8b3a62)" },
  { id: "purple", css: "linear-gradient(135deg,#89609e,#5b3d70)" },
  { id: "navy", css: "linear-gradient(135deg,#172b4d,#3b5a8a)" },
];

export const uid = (() => {
  let n = 1000;
  return (prefix) => `${prefix}-${++n}`;
})();

export function makeCard(title, opts = {}) {
  return {
    id: uid("card"),
    title,
    description: opts.description || "",
    labels: opts.labels || [],
    due: opts.due || "",
  };
}

export function makeList(title, cards) {
  return { id: uid("list"), title, cards };
}

export function makeBoard(title, bg, lists) {
  return { id: uid("board"), title, bg, starred: false, lists };
}

export const initialBoards = [
  makeBoard("Product Launch", "blue", [
    makeList("Backlog", [
      makeCard("Research competitor pricing", { labels: ["blue"] }),
      makeCard("Draft landing page copy", { labels: ["green"], due: "2026-07-10" }),
    ]),
    makeList("In Progress", [
      makeCard("Design onboarding flow", { labels: ["purple", "yellow"] }),
      makeCard("Set up analytics events", { description: "Track signup funnel drop-off." }),
    ]),
    makeList("Review", [
      makeCard("QA the checkout flow", { labels: ["red"], due: "2026-07-08" }),
    ]),
    makeList("Done", [
      makeCard("Buy domain name"),
      makeCard("Kickoff meeting notes"),
    ]),
  ]),
  makeBoard("Personal Goals", "green", [
    makeList("To Do", [makeCard("Read two books this month")]),
    makeList("Doing", [makeCard("Morning runs x3/week", { labels: ["orange"] })]),
    makeList("Done", []),
  ]),
];