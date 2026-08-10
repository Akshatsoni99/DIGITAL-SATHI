function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <div className="text-xl font-bold text-cyan-400">
            DIGITAL SATHI 🚀
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Your AI-powered digital companion.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#home" className="transition hover:text-cyan-400">
            Home
          </a>

          <a href="#features" className="transition hover:text-cyan-400">
            Features
          </a>

          <a href="#pricing" className="transition hover:text-cyan-400">
            Pricing
          </a>

          <a href="#contact" className="transition hover:text-cyan-400">
            Contact
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-gray-600">
        © 2026 Digital Saathi. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
