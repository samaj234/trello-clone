const PROVIDERS = [
  { name: "Google", color: "#EA4335" },
  { name: "Microsoft", color: "#00A4EF" },
  { name: "Apple", color: "#000000" },
  { name: "Slack", color: "#4A154B" },
];

function ProviderIcon({ name, color }) {
  return (
    <span
      className="flex h-5 w-5 items-center justify-center rounded-sm text-[10px] font-bold text-white"
      style={{ background: color }}
    >
      {name[0]}
    </span>
  );
}

export default function SocialButtons() {
  return (
    <div className="flex flex-col gap-2.5">
      {PROVIDERS.map((p) => (
        <button
          key={p.name}
          className="flex w-full items-center justify-center gap-3 rounded-md border border-[#dcdfe4] px-4 py-2.5 text-sm font-medium text-[#172b4d] hover:bg-[#f7f8f9]"
        >
          <ProviderIcon name={p.name} color={p.color} />
          Continue with {p.name}
        </button>
      ))}
    </div>
  );
}