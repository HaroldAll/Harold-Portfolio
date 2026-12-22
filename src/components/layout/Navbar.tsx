
import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI Evaluation', href: '#ai-evaluation' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        closeMenu()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#D8C3A5]/40 bg-[#F7F2E8]/95 shadow-sm backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 sm:py-5 lg:px-10"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="font-serif text-2xl font-bold tracking-tight text-[#30251F]"
          aria-label="Harold Osagiede home"
        >
          HAROLD<span className="text-[#C47758]">.</span>
        </a>

        <div className="hidden items-center gap-6 xl:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-[#766B61] transition-colors duration-200 hover:text-[#C47758]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-md bg-[#D8C3A5] px-5 py-3 text-sm font-bold text-[#30251F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C47758] hover:text-white xl:inline-flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-lg p-3 text-[#30251F] transition hover:bg-[#D8C3A5]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758] xl:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#D8C3A5]/50 bg-[#F7F2E8] px-6 py-6 shadow-lg xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-[#30251F] transition-colors hover:bg-[#D8C3A5]/30 hover:text-[#C47758] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-[#D8C3A5] px-5 py-4 text-sm font-bold text-[#30251F] transition hover:bg-[#C47758] hover:text-white"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
