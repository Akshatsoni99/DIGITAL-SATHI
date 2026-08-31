export default function LoginPage() {
  return (
    <section className="ds-section">
      <div className="mx-auto max-w-md px-6">
        <div className="ds-card p-7">
          <span className="ds-eyebrow">✦ Welcome Back</span>

          <h1 className="mt-5 text-3xl font-black">
            Login to Digital Saathi
          </h1>

          <p className="mt-3 text-sm text-white/40">
            Your account and personalized assistance will live here.
          </p>

          <div className="mt-7 space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none"
            />

            <button
              type="button"
              className="w-full rounded-xl bg-cyan-300 px-5 py-3 font-bold text-black"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}