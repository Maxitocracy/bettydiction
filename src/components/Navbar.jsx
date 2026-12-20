
import { useState } from 'react'

function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Shop', href: '#shop' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[#E9E3D8] bg-[#F8F6F0]/95 backdrop-blur-md">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Brand */}
        
{/* Brand */}
<a
  href="#home"
  className="flex items-center gap-3"
>
  <img
    src="/brand/bettydiction-logo.svg"
    alt="BettyDiction Academy logo"
    className="h-12 w-auto object-contain"
  />

  <span className="leading-tight">
    <span className="block text-xl font-bold tracking-tight text-[#172638]">
      BettyDiction
    </span>

    <span className="block text-[10px] font-medium tracking-[0.25em] text-[#C5A15B]">
      ACADEMY
    </span>
  </span>
</a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#333333] transition-colors hover:text-[#C5A15B]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#pricing"
            className="rounded-md bg-[#172638] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#C5A15B]"
          >
            Register for Classes
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl text-[#172638] md:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? '×' : '☰'}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-[#E9E3D8] bg-[#F8F6F0] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-[#172638]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="rounded-md bg-[#172638] px-5 py-3 text-center text-sm text-white"
            >
              Register for Classes
            </a>
          </div>
        </div>
      )}

    </header>
  )
}

export default Navbar
