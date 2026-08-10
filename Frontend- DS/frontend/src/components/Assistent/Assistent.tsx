export default function Assistant() {
  return (
    <section id="assistant" className="ds-section relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[140px]" />

      <div className="ds-container relative z-10">
        <div className="overflow-hidden rounded-[32px] border border-cyan-300/15 bg-gradient-to-br from-cyan-300/[0.08] via-white/[0.03] to-purple-500/[0.06] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.3)] md:p-10 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="ds-eyebrow">🤖 AI Government Assistant</span>

              <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
                Government help,
                <span className="block text-cyan-300">
                  without the headache.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/50">
                Ask questions about schemes, services, documents and citizen
                processes in natural language and get simple structured
                guidance.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Government Schemes",
                  "Scholarships",
                  "Documents",
                  "Eligibility",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/60"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="mt-9 rounded-2xl bg-cyan-300 px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-cyan-200"
              >
                Ask Digital Saathi →
              </button>
            </div>

            <div className="ds-card overflow-hidden p-5">
              <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10">
                  🤖
                </div>

                <div>
                  <div className="text-sm font-bold text-white">
                    Digital Saathi
                  </div>
                  <div className="text-xs text-emerald-300">
                    ● Ready to help
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-cyan-300 px-4 py-3 text-sm font-medium text-black">
                  Which government scholarships can I apply for?
                </div>

                <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-6 text-white/65">
                  I can help you discover relevant scholarships based on
                  education, state, category and eligibility information.
                </div>
              </div>

              <div className="mt-6 flex gap-2 rounded-2xl border border-white/10 bg-black/20 p-2">
                <div className="flex-1 px-3 py-2 text-sm text-white/30">
                  Ask anything...
                </div>

                <button
                  type="button"
                  className="rounded-xl bg-cyan-300 px-4 py-2 font-bold text-black"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
