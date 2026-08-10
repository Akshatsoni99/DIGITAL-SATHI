export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-[76px]"
    >
      <div className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />
      <div className="absolute right-[5%] top-[30%] h-80 w-80 rounded-full bg-purple-500/10 blur-[110px]" />

      <div className="ds-container relative z-10 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="ds-fade-up mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-sm text-cyan-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
            AI-powered citizen assistance
          </div>

          <h1 className="ds-fade-up ds-delay-1 text-5xl font-black leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Your Digital
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Saathi.
            </span>
          </h1>

          <p className="ds-fade-up ds-delay-2 mx-auto mt-7 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
            Understand government schemes, scholarships, documents and everyday
            citizen services with simple AI-powered guidance.
          </p>

          <div className="ds-fade-up ds-delay-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#assistant"
              className="group rounded-2xl bg-cyan-300 px-7 py-4 font-bold text-black shadow-[0_0_40px_rgba(34,211,238,0.2)] transition hover:-translate-y-1 hover:bg-cyan-200"
            >
              Start with AI Assistant
              <span className="ml-2 transition group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#features"
              className="rounded-2xl border border-white/10 bg-white/[0.04] px-7 py-4 font-semibold text-white transition hover:border-cyan-300/30 hover:bg-white/[0.08]"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ["🤖", "AI Guidance", "Simple answers"],
              ["📄", "Documents", "Understand paperwork"],
              ["🏛️", "Government", "Schemes & services"],
            ].map(([icon, title, text]) => (
              <div key={title} className="ds-card p-5 text-left">
                <div className="mb-3 text-2xl">{icon}</div>
                <div className="font-bold text-white">{title}</div>
                <div className="mt-1 text-sm text-white/45">{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
