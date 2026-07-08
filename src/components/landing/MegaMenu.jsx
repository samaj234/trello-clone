export default function MegaMenu({ heading, items, panel, columns = 2 }) {
  return (
    <div className="absolute inset-x-0 top-full z-30 flex border-t border-black/5 bg-white shadow-lg">
      <div className="flex-1 px-10 py-8">
        <div className="mx-auto max-w-2xl">
          {heading && (
            <h3 className="mb-6 text-lg font-bold text-[#172b4d]">{heading}</h3>
          )}
          <div
            className={
              columns === 1
                ? "flex flex-col gap-2"
                : "grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2"
            }
          >
            {items.map((item) => {
              const Icon = item.icon;
              const highlightRing =
                item.highlight === "pink"
                  ? "bg-[#fdf1fb] ring-1 ring-[#e774bb]/30"
                  : item.highlight === "yellow"
                  ? "bg-[#fffae6] ring-1 ring-[#e2b203]/40"
                  : "";
              return (
                <div
                  key={item.title}
                  className={`flex items-center justify-between rounded-md p-3 ${highlightRing} ${
                    !item.highlight ? "hover:bg-[#f7f8f9]" : ""
                  }`}
                >
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <Icon size={16} className="text-[#44546f]" />
                      <p
                        className={`text-[15px] font-semibold text-[#172b4d] ${
                          item.highlight ? "underline" : ""
                        }`}
                      >
                        {item.title}
                      </p>
                    </div>
                    <p
                      className={`text-sm leading-snug text-[#626f86] ${
                        item.highlight ? "underline" : ""
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                  {item.cta && (
                    <button className="ml-4 flex-shrink-0 rounded-md border border-[#e2b203] px-4 py-2 text-sm font-semibold text-[#172b4d] hover:bg-[#fdf1d3]">
                      {item.cta}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="w-[340px] flex-shrink-0 bg-[#f6f5fd] px-8 py-8">
        <h4 className="mb-2 text-lg font-bold text-[#172b4d]">{panel.title}</h4>
        {panel.desc && (
          <p className="mb-4 text-sm leading-snug text-[#44546f]">{panel.desc}</p>
        )}

        {panel.items && (
          <ul className="mb-4 space-y-3">
            {panel.items.map((p) => (
              <li key={p.title}>
                <p className="text-sm font-semibold text-[#172b4d]">{p.title}</p>
                <p className="text-xs leading-snug text-[#626f86]">{p.desc}</p>
              </li>
            ))}
          </ul>
        )}

        {panel.cta && (
          <button className="rounded-md border border-[#0c66e4] px-4 py-2 text-sm font-semibold text-[#0c66e4] hover:bg-[#e9f2ff]">
            {panel.cta}
          </button>
        )}
      </div>
    </div>
  );
}