
import {
  ArrowUp,
  Code2,
  BriefcaseBusiness,
} from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI Evaluation', href: '#ai-evaluation' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="border-t border-[#D8C3A5]/20 bg-[#30251F] px-6 py-10 text-[#D8C3A5] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="font-serif text-2xl font-bold tracking-tight text-[#F7F2E8]"
            >
              HAROLD<span className="text-[#C47758]">.</span>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[#D8C3A5]/70">
              Software development, AI evaluation, and practical digital
              product development.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-6 gap-y-4"
          >
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#D8C3A5]/80 transition-colors hover:text-[#D99576]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/HaroldAll"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="rounded-full border border-[#D8C3A5]/20 p-3 transition hover:border-[#C47758] hover:text-[#D99576]"
            >
              <Code2 size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/harold-osagiede/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-full border border-[#D8C3A5]/20 p-3 transition hover:border-[#C47758] hover:text-[#D99576]"
            >
              <BriefcaseBusiness size={19} />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="rounded-full bg-[#C47758] p-3 text-white transition hover:bg-[#B66A4C]"
            >
              <ArrowUp size={19} />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#D8C3A5]/15 pt-6 text-center">
          <p className="text-xs text-[#D8C3A5]/60">
            © {new Date().getFullYear()} Harold Osagiede. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
