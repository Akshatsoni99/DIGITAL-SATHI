const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Assistant", href: "#assistant" },
  { label: "Schemes", href: "#schemes" },
  { label: "Scholarships", href: "#scholarships" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <div className="ds-container py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <a href="#home" className="text-xl font-black tracking-tight">
              <span className="text-cyan-300">DIGITAL</span>{" "}
              <span className="text-white">SATHI</span> 🚀
            </a>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/35">
              Making digital services, government information and citizen
              assistance easier to understand.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Explore</p>

            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/40 transition hover:text-cyan-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/25 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Digital Saathi. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a href="#home" className="hover:text-white/60">
              Privacy
            </a>

            <a href="#home" className="hover:text-white/60">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
