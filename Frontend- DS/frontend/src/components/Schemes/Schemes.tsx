function Schemes() {
  const categories = [
    {
      icon: "🎓",
      title: "Education",
      description: "Scholarships, student benefits and education schemes.",
    },
    {
      icon: "💰",
      title: "Financial Support",
      description: "Government assistance and financial support programs.",
    },
    {
      icon: "🏠",
      title: "Housing",
      description: "Housing-related schemes and citizen support.",
    },
    {
      icon: "💼",
      title: "Employment",
      description: "Employment, skills and career-related programs.",
    },
    {
      icon: "🏥",
      title: "Healthcare",
      description: "Healthcare schemes and citizen services.",
    },
    {
      icon: "🌾",
      title: "Agriculture",
      description: "Farmer support and agriculture-related schemes.",
    },
  ];

  return (
    <section id="schemes" className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            GOVERNMENT SCHEMES
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Find the right
            <span className="text-cyan-400"> support.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Discover government schemes and services that may be relevant to
            your needs.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
            >
              <div className="mb-6 text-4xl">{category.icon}</div>

              <h3 className="text-xl font-bold">{category.title}</h3>

              <p className="mt-3 leading-7 text-gray-400">
                {category.description}
              </p>

              <button className="mt-6 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300">
                Explore →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Schemes;
