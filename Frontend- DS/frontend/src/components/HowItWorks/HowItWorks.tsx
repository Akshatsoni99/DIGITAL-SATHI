function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Tell Digital Saathi",
      description:
        "Simply explain what you need in normal language. No complicated government terminology.",
      icon: "💬",
    },
    {
      number: "02",
      title: "AI Understands",
      description:
        "Our AI understands your requirement and finds the relevant information, process or service.",
      icon: "🧠",
    },
    {
      number: "03",
      title: "Get Clear Guidance",
      description:
        "Receive simple step-by-step guidance, documents required and important information.",
      icon: "✨",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="min-h-screen bg-black px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            HOW IT WORKS
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Government services,
            <span className="text-cyan-400"> made simple.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Digital Saathi turns complicated processes into simple,
            understandable steps.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-5xl">{step.icon}</span>

                <span className="text-sm font-bold text-cyan-400">
                  {step.number}
                </span>
              </div>

              <h3 className="text-2xl font-bold">{step.title}</h3>

              <p className="mt-4 leading-7 text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
