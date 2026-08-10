export default function Features() {
  const features = [
    {
      title: "AI Government Assistant",
      description:
        "Get simple guidance about government services, schemes and citizen processes.",
      icon: "🤖",
    },
    {
      title: "Document Assistance",
      description:
        "Understand documents, forms and important information without complicated language.",
      icon: "📄",
    },
    {
      title: "Scheme Discovery",
      description:
        "Find relevant government schemes and understand their basic eligibility and process.",
      icon: "🏛️",
    },
    {
      title: "Smart Guidance",
      description:
        "Ask questions naturally and get structured, easy-to-understand answers.",
      icon: "✨",
    },
  ];

  return (
    <section id="features" className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Powerful Features
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            One Digital Saathi.
            <br />
            Many Everyday Problems.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Everything you need to understand digital services, government
            processes and important citizen information.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <div className="text-4xl">{feature.icon}</div>

              <h3 className="mt-6 text-xl font-semibold">{feature.title}</h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
