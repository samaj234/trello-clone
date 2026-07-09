export default function AuthCard({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f9] px-4 py-10">
      <div className="w-full max-w-[400px]">
        <div className="mb-6 flex justify-center">
          <div className="flex flex-col items-center leading-tight text-[#0c66e4]">
            <span className="text-[11px] font-bold tracking-wide">ATLASSIAN</span>
            <div className="flex items-center gap-1.5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="9" height="9" rx="2" fill="#0c66e4" />
                <rect x="13" y="2" width="9" height="9" rx="2" fill="#0c66e4" opacity="0.4" />
              </svg>
              <span className="text-2xl font-bold text-[#172b4d]">Trello</span>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-black/10 bg-white p-8 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}