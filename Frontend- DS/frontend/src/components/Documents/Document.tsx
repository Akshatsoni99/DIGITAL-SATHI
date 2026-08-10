export default function Document() {
  return (
    <section id="documents" className="ds-section relative">
      <div className="ds-container">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="ds-eyebrow">✦ Document Assistance</span>

            <h2 className="ds-title">
              Documents shouldn't
              <span className="block text-cyan-300">feel complicated.</span>
            </h2>

            <p className="ds-description mx-0">
              Upload or provide document information and Digital Saathi will
              eventually help explain what it means, what information matters
              and what steps may be required.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Understand complicated forms",
                "Identify important information",
                "Know which documents may be required",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-white/60"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-300/10 text-cyan-300">
                    ✓
                  </span>

                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="ds-card p-6 md:p-8">
            <div className="rounded-2xl border border-dashed border-cyan-300/20 bg-cyan-300/[0.03] p-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.06] text-3xl">
                📄
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                Document Assistant
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/40">
                Upload a supported document and get easy-to-understand guidance.
              </p>

              <button
                type="button"
                className="mt-7 rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-6 py-3 text-sm font-bold text-cyan-200 transition hover:bg-cyan-300/20"
              >
                Choose Document
              </button>

              <p className="mt-4 text-xs text-white/25">
                Document processing will be enabled in the next product phase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
