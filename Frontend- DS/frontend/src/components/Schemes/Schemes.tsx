const schemes = [
  {
    icon: "🎓",
    title: "Education Support",
    description:
      "Explore government support programs related to education and students.",
  },
  {
    icon: "💼",
    title: "Employment & Skills",
    description:
      "Discover programs focused on skills, employment and career support.",
  },
  {
    icon: "🏠",
    title: "Housing & Welfare",
    description: "Understand relevant welfare and citizen support programs.",
  },
];

export default function Schemes() {
  return (
    <section id="schemes" className="ds-section">
      <div className="ds-container">
        <div className="ds-section-header">
          <span className="ds-eyebrow">🏛️ Scheme Discovery</span>

          <h2 className="ds-title">
            Find support that's
            <span className="block text-cyan-300">relevant to you.</span>
          </h2>

          <p className="ds-description">
            Instead of searching through complicated portals, discover
            government programs through a simpler interface.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {schemes.map((scheme) => (
            <div key={scheme.title} className="ds-card group p-7">
              <div className="text-4xl">{scheme.icon}</div>

              <h3 className="mt-6 text-xl font-bold text-white">
                {scheme.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/45">
                {scheme.description}
              </p>

              <button
                type="button"
                className="mt-7 text-sm font-bold text-cyan-300"
              >
                Explore programs →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
