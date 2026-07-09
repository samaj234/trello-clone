import { Play } from "lucide-react";

export default function Hero({ onSignup }) {
  return (
    <section className="bg-[#f7f8f9] px-6 pt-16 pb-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-[#0c66e4]">
            Trello 101
          </p>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight text-[#172b4d] md:text-5xl">
            Capture, organize, and tackle your to-dos from anywhere
          </h1>
          <p className="mb-6 max-w-md text-lg text-[#44546f]">
            Stay on top of every task, idea, and responsibility with boards, lists,
            and cards that keep your whole team moving in the same direction.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSignup();
              }}
              className="flex overflow-hidden rounded-md ring-1 ring-[#dcdfe4]"
            >
              <input
                type="email"
                placeholder="Email address"
                className="w-56 px-3 py-2.5 text-sm outline-none"
              />
              <button
                type="submit"
                className="bg-[#0c66e4] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0055cc]"
              >
                Sign up
              </button>
            </form>
            <button
            className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold text-[#0c66e4] hover:bg-[#e9f2ff]">
              <Play size={16} /> Watch video
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-xl bg-white p-4 shadow-xl ring-1 ring-black/5">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#f87168]" />
              <span className="h-3 w-3 rounded-full bg-[#e2b203]" />
              <span className="h-3 w-3 rounded-full bg-[#4bce97]" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["To Do", "Doing", "Done"].map((col, i) => (
                <div key={col} className="rounded-lg bg-[#f1f2f4] p-2">
                  <p className="mb-2 text-xs font-semibold text-[#172b4d]">{col}</p>
                  {Array.from({ length: 3 - i }).map((_, j) => (
                    <div key={j} className="mb-2 rounded-md bg-white p-2 shadow-sm">
                      <div className="mb-1 h-1.5 w-8 rounded-full bg-[#4bce97]" />
                      <div className="h-2 w-full rounded bg-[#dcdfe4]" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}               