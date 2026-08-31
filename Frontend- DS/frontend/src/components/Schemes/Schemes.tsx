import { useEffect, useState } from "react";
import { api, type Scheme } from "../../services/api";

export default function Schemes() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSchemes() {
      try {
        setLoading(true);
        setError("");

        const response = await api.schemes();
        setSchemes(response.data);
      } catch (err) {
        console.error("Schemes loading error:", err);
        setError("Schemes could not be loaded right now.");
      } finally {
        setLoading(false);
      }
    }

    loadSchemes();
  }, []);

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
            Discover government programmes through a simpler interface instead
            of searching through complicated portals.
          </p>
        </div>

        {loading && (
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="ds-card h-64 animate-pulse p-7">
                <div className="h-10 w-10 rounded-xl bg-white/10" />
                <div className="mt-6 h-5 w-2/3 rounded bg-white/10" />
                <div className="mt-4 h-16 rounded bg-white/5" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-6 text-center text-red-200">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid gap-5 md:grid-cols-3">
            {schemes.map((scheme) => (
              <article
                key={scheme.id}
                className="ds-card group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-xl">
                    🏛️
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/50">
                    {scheme.category}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {scheme.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-white/45">
                  {scheme.description}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs text-white/35">Status</p>

                  <p className="mt-1 text-xs text-cyan-200/70">
                    {scheme.status}
                  </p>
                </div>

                <a
                  href={scheme.officialPortal}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-sm font-bold text-cyan-200 transition hover:bg-cyan-300 hover:text-black"
                >
                  Official Portal ↗
                </a>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && schemes.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-white/50">
            No schemes are available right now.
          </div>
        )}
      </div>
    </section>
  );
}
