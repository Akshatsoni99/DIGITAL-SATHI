import { useEffect, useState } from "react";
import { api, type Scholarship } from "../../services/api";

export default function Scholarships() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadScholarships() {
      try {
        setLoading(true);
        setError("");

        const response = await api.scholarships();

        setScholarships(response.data);
      } catch (err) {
        console.error("Scholarships loading error:", err);
        setError("Scholarships could not be loaded right now.");
      } finally {
        setLoading(false);
      }
    }

    loadScholarships();
  }, []);

  return (
    <section id="scholarships" className="ds-section">
      <div className="ds-container">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.025] p-7 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.5fr]">
            <div>
              <span className="ds-eyebrow">🎓 Scholarships</span>

              <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
                Discover support
                <span className="block text-cyan-300">made for students.</span>
              </h2>

              <p className="mt-5 leading-7 text-white/45">
                Explore scholarship opportunities and understand their basic
                purpose, category and official application source.
              </p>

              <button
                type="button"
                onClick={() =>
                  document.getElementById("scholarships-list")?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  })
                }
                className="mt-7 rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-200"
              >
                Explore Scholarships ↓
              </button>
            </div>

            <div id="scholarships-list">
              {loading && (
                <div className="grid gap-4">
                  {[1, 2].map((item) => (
                    <div key={item} className="ds-card h-32 animate-pulse p-5">
                      <div className="h-5 w-1/2 rounded bg-white/10" />
                      <div className="mt-4 h-10 rounded bg-white/5" />
                    </div>
                  ))}
                </div>
              )}

              {!loading && error && (
                <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-6 text-red-200">
                  {error}
                </div>
              )}

              {!loading && !error && (
                <div className="grid gap-4">
                  {scholarships.map((scholarship) => (
                    <article
                      key={scholarship.id}
                      className="ds-card p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-2xl">
                            🎓
                          </div>

                          <div>
                            <h3 className="font-bold text-white">
                              {scholarship.name}
                            </h3>

                            <p className="mt-1 text-xs text-cyan-200/70">
                              {scholarship.category}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-6 text-white/45">
                        {scholarship.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="text-xs text-white/35">
                          {scholarship.status}
                        </span>

                        <a
                          href={scholarship.officialPortal}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-300 hover:text-black"
                        >
                          Official Source ↗
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {!loading && !error && scholarships.length === 0 && (
                <div className="rounded-2xl border border-white/10 p-8 text-center text-white/40">
                  No scholarships available right now.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
