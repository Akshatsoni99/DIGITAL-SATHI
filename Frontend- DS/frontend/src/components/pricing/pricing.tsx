const plans = [
  {
    name: "Free",
    price: "₹0",
    description: "Explore Digital Saathi and get basic guidance.",
    features: [
      "Basic AI guidance",
      "Scheme discovery",
      "Scholarship discovery",
      "Basic document guidance",
    ],
    featured: false,
  },
  {
    name: "Saathi Plus",
    price: "₹199",
    description: "For users who want deeper assistance and more tools.",
    features: [
      "Everything in Free",
      "Advanced AI assistance",
      "Personalized recommendations",
      "Document assistance",
      "Priority features",
    ],
    featured: true,
  },
  {
    name: "Family",
    price: "₹399",
    description: "Useful assistance for multiple people in a household.",
    features: [
      "Everything in Saathi Plus",
      "Multiple profiles",
      "Family-oriented guidance",
      "Higher usage limits",
      "Priority support",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="ds-section relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/5 blur-[140px]" />

      <div className="ds-container relative z-10">
        <div className="ds-section-header">
          <span className="ds-eyebrow">✦ Simple Pricing</span>

          <h2 className="ds-title">
            Helpful should be
            <span className="block text-cyan-300">accessible.</span>
          </h2>

          <p className="ds-description">
            Start free. Upgrade only when you need additional capabilities.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-[28px] border p-7 transition duration-300 hover:-translate-y-2 ${
                plan.featured
                  ? "border-cyan-300/40 bg-cyan-300/[0.07] shadow-[0_0_70px_rgba(34,211,238,0.08)]"
                  : "border-white/10 bg-white/[0.035]"
              }`}
            >
              {plan.featured && (
                <div className="absolute right-6 top-6 rounded-full bg-cyan-300 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-black">
                  Popular
                </div>
              )}

              <p className="text-sm font-semibold text-white/50">{plan.name}</p>

              <div className="mt-5 flex items-end gap-2">
                <span className="text-5xl font-black text-white">
                  {plan.price}
                </span>

                {plan.price !== "₹0" && (
                  <span className="mb-2 text-sm text-white/35">/ month</span>
                )}
              </div>

              <p className="mt-5 min-h-[72px] text-sm leading-6 text-white/45">
                {plan.description}
              </p>

              <div className="my-7 h-px bg-white/10" />

              <div className="space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 text-sm text-white/65"
                  >
                    <span className="mt-0.5 text-cyan-300">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className={`mt-8 w-full rounded-xl px-5 py-3.5 text-sm font-bold transition ${
                  plan.featured
                    ? "bg-cyan-300 text-black hover:bg-cyan-200"
                    : "border border-white/10 bg-white/[0.05] text-white hover:bg-white/[0.1]"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-white/25">
          Pricing and included features may change before production launch.
        </p>
      </div>
    </section>
  );
}
