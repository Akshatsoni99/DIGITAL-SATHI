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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-[calc(100%-28px)] max-w-[1200px] items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight"
        >
          <span className="text-cyan-300">DIGITAL</span>
          <span className="text-white">SATHI</span>
          <span className="text-lg">🚀</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#assistant"
          className="hidden rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300/20 md:block"
        >
          Try Assistant
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-white/10 px-3 py-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/95 px-5 py-5 md:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-white/80 transition hover:bg-white/5 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#assistant"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-cyan-300 px-4 py-3 text-center font-bold text-black"
            >
              Try Assistant
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
