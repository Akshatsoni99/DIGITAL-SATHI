export default function DashboardPage() {
  return (
    <section className="ds-section">
      <div className="ds-container">
        <span className="ds-eyebrow">✦ Dashboard</span>

        <h1 className="ds-title">
          Your Digital
          <span className="block text-cyan-300">Saathi.</span>
        </h1>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="ds-card p-6">
            <p className="text-sm text-white/35">Saved</p>
            <p className="mt-3 text-3xl font-black">0</p>
            <p className="mt-2 text-sm text-white/35">
              Schemes
            </p>
          </div>

          <div className="ds-card p-6">
            <p className="text-sm text-white/35">Saved</p>
            <p className="mt-3 text-3xl font-black">0</p>
            <p className="mt-2 text-sm text-white/35">
              Scholarships
            </p>
          </div>

          <div className="ds-card p-6">
            <p className="text-sm text-white/35">AI Questions</p>
            <p className="mt-3 text-3xl font-black">0</p>
            <p className="mt-2 text-sm text-white/35">
              Conversations
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}