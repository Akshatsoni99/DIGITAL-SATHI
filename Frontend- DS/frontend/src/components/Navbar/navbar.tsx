import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Assistant", href: "#assistant" },
    { label: "Schemes", href: "#schemes" },
    { label: "Scholarships", href: "#scholarships" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-[calc(100%-28px)] max-w-[1200px] items-center justify-between gap-4">

        {/* LOGO */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight"
        >
          <span className="text-cyan-300">
            DIGITAL
          </span>

          <span className="text-white">
            SATHI
          </span>

          <span className="text-lg">
            🚀
          </span>
        </a>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/65 transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* DESKTOP AUTH */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="/login"
            className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-white/70 transition hover:border-cyan-300/30 hover:text-cyan-300"
          >
            Login
          </a>

          <a
            href="/signup"
            className="rounded-xl bg-cyan-300 px-4 py-2.5 text-sm font-bold text-black transition hover:bg-cyan-200"
          >
            Sign up
          </a>

          <a
            href="#assistant"
            className="rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300/20"
          >
            Try Assistant
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="rounded-lg border border-white/10 px-3 py-2 text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-white/10 bg-black/95 px-5 py-5 md:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col gap-2">

            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-white/80 transition hover:bg-white/5 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}

            <div className="my-2 h-px bg-white/10" />

            <a
              href="/login"
              onClick={closeMenu}
              className="rounded-xl border border-white/10 px-4 py-3 text-center font-semibold text-white/80"
            >
              Login
            </a>

            <a
              href="/signup"
              onClick={closeMenu}
              className="rounded-xl bg-cyan-300 px-4 py-3 text-center font-bold text-black"
            >
              Create Account
            </a>

            <a
              href="#assistant"
              onClick={closeMenu}
              className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-center font-bold text-cyan-200"
            >
              Try Assistant →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}