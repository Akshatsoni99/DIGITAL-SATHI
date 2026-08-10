function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      description: "For everyday citizen assistance.",
      features: [
        "AI guidance",
        "Basic scheme discovery",
        "Basic document guidance",
        "Simple explanations",
      ],
    },
    {
      name: "Saathi Plus",
      price: "₹99",
      description: "For users who need more assistance.",
      features: [
        "Everything in Free",
        "Personalized recommendations",
        "Advanced document assistance",
        "Saved profile",
        "Priority features",
      ],
      featured: true,
    },
    {
      name: "Family",
      price: "₹199",
      description: "Useful for managing assistance for a family.",
      features: [
        "Everything in Saathi Plus",
        "Multiple profiles",
        "Advanced assistance",
        "Family document organization",
        "Priority support",
      ],
    },
  ];

  return (
    <section id="pricing" className="bg-[#050505] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            PRICING
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Simple plans.
            <span className="text-cyan-400"> Real value.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Start free and upgrade only when you need advanced assistance.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 ${
                plan.featured
                  ? "border-cyan-400/50 bg-cyan-400/[0.07]"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              {plan.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold text-black">
                  POPULAR
                </span>
              )}

              <h3 className="text-2xl font-bold">{plan.name}</h3>

              <p className="mt-3 min-h-[48px] text-sm text-gray-400">
                {plan.description}
              </p>

              <div className="mt-8">
                <span className="text-5xl font-bold">{plan.price}</span>
                {plan.price !== "₹0" && (
                  <span className="text-gray-500"> / month</span>
                )}
              </div>

              <button
                className={`mt-8 w-full rounded-xl px-5 py-3 font-semibold transition ${
                  plan.featured
                    ? "bg-cyan-400 text-black hover:bg-cyan-300"
                    : "border border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                Get Started
              </button>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex gap-3 text-sm text-gray-300"
                  >
                    <span className="text-cyan-400">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
