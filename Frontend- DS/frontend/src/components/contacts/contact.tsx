export default function Contact() {
  return (
    <section id="contact" className="ds-section">
      <div className="ds-container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="ds-eyebrow">✦ Contact</span>

            <h2 className="ds-title">
              Have something
              <span className="block text-cyan-300">to say?</span>
            </h2>

            <p className="ds-description mx-0">
              Found an issue, have an idea or want to work with Digital Saathi?
              Send us a message.
            </p>

            <div className="mt-8 space-y-4">
              <div className="ds-card p-5">
                <div className="text-sm text-white/35">Email</div>
                <div className="mt-1 font-semibold text-white">
                  hello@digitalsaathi.ai
                </div>
              </div>

              <div className="ds-card p-5">
                <div className="text-sm text-white/35">Response</div>
                <div className="mt-1 font-semibold text-white">
                  We aim to respond as soon as possible.
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="ds-card p-6 md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-white/60">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-cyan-300/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/60">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-cyan-300/40"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-white/60">
                Subject
              </label>

              <input
                type="text"
                placeholder="How can we help?"
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-cyan-300/40"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-white/60">
                Message
              </label>

              <textarea
                rows={6}
                placeholder="Tell us what's on your mind..."
                className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-cyan-300/40"
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-bold text-black transition hover:bg-cyan-200"
            >
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
