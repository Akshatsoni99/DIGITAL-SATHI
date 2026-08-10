function Contact() {
  return (
    <section id="contact" className="bg-[#050505] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              CONTACT
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Need help?
              <span className="text-cyan-400"> Talk to us.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-400">
              Have a question, suggestion or feedback? Send us a message.
            </p>
          </div>

          <form className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400/50"
              />

              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400/50"
              />

              <textarea
                rows={5}
                placeholder="Your message"
                className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400/50"
              />

              <button
                type="button"
                className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-black transition hover:bg-cyan-300"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
