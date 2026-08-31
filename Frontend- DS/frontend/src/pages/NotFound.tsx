export default function NotFoundPage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Error 404
        </p>

        <h1 className="mt-4 text-6xl font-bold text-white">
          Page Not Found
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-gray-400">
          The page you are looking for does not exist or may have been moved.
        </p>

        <a
          href="/"
          className="mt-8 inline-block rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black"
        >
          Back to Home
        </a>
      </div>
    </section>
  );
}