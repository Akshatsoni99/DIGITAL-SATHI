function Assistant() {
  return (
    <section id="assistant" className="bg-[#050505] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.08] via-white/[0.03] to-transparent p-8 md:p-12">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
                AI GOVERNMENT ASSISTANT
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                Ask anything.
                <br />
                <span className="text-cyan-400">Understand everything.</span>
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
                Get simple answers about government schemes, documents,
                applications and everyday citizen services.
              </p>

              <button className="mt-8 rounded-xl bg-cyan-500 px-7 py-3 font-semibold text-white transition hover:bg-cyan-400 hover:text-black">
                Try Digital Saathi
              </button>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-2xl">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/10 text-xl">
                  🤖
                </div>

                <div>
                  <p className="font-semibold">Digital Saathi AI</p>
                  <p className="text-xs text-gray-500">
                    Online • Ready to help
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-cyan-500/10 p-4 text-sm text-gray-200">
                  I need help understanding a government scheme.
                </div>

                <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-gray-300">
                  Absolutely. Tell me the name of the scheme or what kind of
                  help you need, and I’ll guide you through it step by step.
                </div>
              </div>

              <div className="mt-6 flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-2">
                <input
                  type="text"
                  placeholder="Ask Digital Saathi..."
                  className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-gray-600"
                />

                <button className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-black">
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

export default Assistant;
