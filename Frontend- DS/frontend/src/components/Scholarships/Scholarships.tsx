const scholarshipCards = [
  {
    icon: "🎓",
    title: "Student Scholarships",
    description:
      "Explore scholarship opportunities based on education and eligibility.",
  },
  {
    icon: "🏆",
    title: "Merit Support",
    description:
      "Discover programs where academic performance may be an important factor.",
  },
  {
    icon: "💰",
    title: "Financial Assistance",
    description:
      "Find support programs designed to reduce education-related financial burden.",
  },
];

export default function Scholarships() {
  return (
    <section id="scholarships" className="ds-section">
      <div className="ds-container">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.025] p-7 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.5fr]">
            <div>
              <span className="ds-eyebrow">
                🎓 Scholarships
              </span>

              <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
                Don't miss support you're
                <span className="block text-cyan-300">
                  eligible to explore.
                </span>
              </h2>

              <p className="mt-5 leading-7 text-white/45">
                Digital Saathi will help organize scholarship information so
                students can understand eligibility, benefits, documents and
                application steps more easily.
              </p>

              <button
                type="button"
                className="mt-7 rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-200"
              >
                Explore Scholarships
              </button>
            </div>

            <div className="grid gap-4">
              {scholarshipCards.map((card) => (
                <div
                  key={card.title}
                  className="ds-card flex gap-5 p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-2xl">
                    {card.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      {card.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-white/40">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}