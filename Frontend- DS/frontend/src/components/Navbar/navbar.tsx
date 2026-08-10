function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-400/30 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <a
          href="#home"
          className="shrink-0 text-2xl font-bold tracking-wide text-cyan-400"
        >
          DIGITAL SATHI 🚀
        </a>

        <div className="flex items-center gap-5">
          <a
            href="#home"
            className="whitespace-nowrap text-sm text-gray-300 transition hover:text-cyan-400"
          >
            Home
          </a>

          <a
            href="#features"
            className="whitespace-nowrap text-sm text-gray-300 transition hover:text-cyan-400"
          >
            Features
          </a>

          <a
            href="#pricing"
            className="whitespace-nowrap text-sm text-gray-300 transition hover:text-cyan-400"
          >
            Pricing
          </a>

          <a
            href="#contact"
            className="whitespace-nowrap text-sm text-gray-300 transition hover:text-cyan-400"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
