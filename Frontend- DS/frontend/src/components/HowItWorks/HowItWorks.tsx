const steps = [
  {
    number: "01",
    icon: "💬",
    title: "Ask naturally",
    description:
      "Tell Digital Saathi what you need in simple everyday language.",
  },
  {
    number: "02",
    icon: "🧠",
    title: "Saathi understands",
    description:
      "The system understands your question and identifies the relevant category.",
  },
  {
    number: "03",
    icon: "🎯",
    title: "Get relevant guidance",
    description:
      "Receive structured information, eligibility details and next steps.",
  },
  {
    number: "04",
    icon: "🚀",
    title: "Take action",
    description:
      "Follow the required steps, documents and official application process.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="ds-section relative overflow-hidden">
      <div className="ds-container">
        <div className="ds-section-header">
          <span className="ds-eyebrow">✦ How It Works</span>

          <h2 className="ds-title">
            From confusion
            <br />
            <span className="text-cyan-300">to clarity.</span>
          </h2>

          <p className="ds-description">
            Digital Saathi is designed to make complicated digital and
            government processes easier to understand.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="ds-card group relative p-6">
              <div className="mb-8 flex items-center justify-between">
                <div className="text-3xl">{step.icon}</div>

                <span className="text-sm font-bold text-cyan-300/60">
                  {step.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">{step.title}</h3>

              <p className="mt-3 text-sm leading-7 text-white/45">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
