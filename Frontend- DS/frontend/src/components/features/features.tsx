const features = [
  {
    title: "AI Government Assistant",
    description:
      "Get simple guidance about government services, schemes and citizen processes.",
    icon: "🤖",
    tag: "AI Assistant",
  },
  {
    title: "Document Assistance",
    description:
      "Understand documents, forms and important information without complicated language.",
    icon: "📄",
    tag: "Documents",
  },
  {
    title: "Scheme Discovery",
    description:
      "Find relevant government schemes and understand their basic eligibility and process.",
    icon: "🏛️",
    tag: "Schemes",
  },
  {
    title: "Smart Guidance",
    description:
      "Ask questions naturally and get structured, easy-to-understand answers.",
    icon: "✨",
    tag: "Smart AI",
  },
];

export default function Features() {
  return (
    <section id="features" className="ds-section relative overflow-hidden">
      <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-cyan-400/5 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-purple-500/5 blur-[120px]" />

      <div className="ds-container relative z-10">
        <div className="ds-section-header">
          <span className="ds-eyebrow">✦ Powerful Features</span>

          <h2 className="ds-title">
            One Digital Saathi.
            <br />
            <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
              Many Everyday Problems.
            </span>
          </h2>

          <p className="ds-description">
            Everything you need to understand digital services, government
            processes and important citizen information — without unnecessary
            complexity.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`ds-card ds-fade-up ds-delay-${Math.min(
                index + 1,
                3,
              )} group relative overflow-hidden p-6`}
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan-400/5 blur-2xl transition group-hover:bg-cyan-400/15" />

              <div className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-3xl transition group-hover:scale-105 group-hover:border-cyan-300/30">
                    {feature.icon}
                  </div>

                  <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold text-white/40">
                    0{index + 1}
                  </span>
                </div>

                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300/80">
                  {feature.tag}
                </span>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/45">
                  {feature.description}
                </p>

                <a
                  href="#assistant"
                  className="mt-6 inline-flex items-center text-sm font-semibold text-cyan-300 transition group-hover:gap-2"
                >
                  Explore
                  <span className="ml-1">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
