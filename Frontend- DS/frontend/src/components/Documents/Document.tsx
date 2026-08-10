function Documents() {
  const documentFeatures = [
    "Understand complicated documents",
    "Find important information",
    "Get simple explanations",
    "Know which documents you may need",
  ];

  return (
    <section id="documents" className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              DOCUMENT ASSISTANCE
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Documents shouldn't
              <span className="text-cyan-400"> confuse you.</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-400">
              Digital Saathi helps people understand forms, documents and
              important information without complicated language.
            </p>

            <div className="mt-8 space-y-4">
              {documentFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400">
                    ✓
                  </span>

                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <div className="rounded-2xl border border-white/10 bg-black/60 p-6">
              <div className="flex items-center gap-4">
                <div className="text-4xl">📄</div>

                <div>
                  <p className="font-semibold">Government Document</p>
                  <p className="text-sm text-gray-500">AI analysis preview</p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="h-3 rounded-full bg-white/10" />
                <div className="h-3 w-4/5 rounded-full bg-white/10" />
                <div className="h-3 w-3/5 rounded-full bg-white/10" />

                <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                  <p className="text-xs uppercase tracking-wider text-cyan-400">
                    AI Summary
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    Important information identified and explained in simple
                    language.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Documents;
