
function Footer() {
  return (
    <footer className="bg-[#172638] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/brand/bettydiction-logo.svg"
                alt="BettyDiction Academy logo"
                className="h-12 w-auto object-contain"
              />

              <span>
                <span className="block text-lg font-bold">
                  BettyDiction
                </span>
                <span className="block text-[10px] font-medium tracking-[0.25em] text-[#C5A15B]">
                  ACADEMY
                </span>
              </span>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
              Master English. Speak with Confidence.
              Building confident communicators through quality
              English language and communication training.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#C5A15B]">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-white/70">
              <li>
                <a href="#home" className="transition-colors hover:text-[#C5A15B]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#C5A15B]">
                  About
                </a>
              </li>
              <li>
                <a href="#shop" className="transition-colors hover:text-[#C5A15B]">
                  Shop
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#C5A15B]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#C5A15B]">
              Get in Touch
            </h3>

            <div className="mt-6 space-y-4 text-sm text-white/70">
              <p>Email: bettydiction@gmail.com</p>
              <p>Phone: 08038110031</p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-16 border-t border-white/15 pt-8">
          <p className="text-center text-xs text-white/50">
            © {new Date().getFullYear()} BettyDiction Academy.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
