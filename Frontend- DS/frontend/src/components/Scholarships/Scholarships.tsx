function Scholarships() {
  const scholarships = [
    {
      icon: "🎓",
      title: "Government Scholarships",
      description:
        "Explore scholarships offered through central and state government programs.",
    },
    {
      icon: "🏫",
      title: "Student Scholarships",
      description:
        "Find opportunities based on education level, course and eligibility.",
    },
    {
      icon: "🏢",
      title: "Private Scholarships",
      description:
        "Discover scholarship programs offered by companies and foundations.",
    },
  ];

  return (
    <section id="scholarships" className="bg-[#050505] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            SCHOLARSHIPS
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Don't miss an
            <span className="text-cyan-400"> opportunity.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Digital Saathi will help you discover scholarship opportunities
            relevant to your profile.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {scholarships.map((scholarship) => (
            <div
              key={scholarship.title}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
            >
              <div className="mb-6 text-4xl">{scholarship.icon}</div>

              <h3 className="text-2xl font-bold">{scholarship.title}</h3>

              <p className="mt-4 leading-7 text-gray-400">
                {scholarship.description}
              </p>

              <button className="mt-7 rounded-xl border border-cyan-400/30 px-5 py-2.5 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-black">
                Find Scholarships
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Scholarships;
