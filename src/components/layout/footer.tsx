
import { ArrowUp } from 'lucide-react'


const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI Evaluation', href: '#ai-evaluation' },
  { label: 'Instruction Test', href: '#instruction-evaluation' },
  { label: 'Factual Test', href: '#factual-evaluation' },
  { label: 'Code Review', href: '#code-review' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]


function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d18] px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="text-2xl font-black tracking-widest text-white">
              HAROLD<span className="text-blue-500">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
              Software development, AI evaluation, and analytical problem-solving.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-4">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm text-slate-400 transition hover:text-blue-400">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-sm text-slate-400 hover:text-white">
              GitHub
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="text-sm text-slate-400 hover:text-white">
              LinkedIn
            </a>
            <a href="#home" aria-label="Back to top" className="rounded-lg border border-white/10 p-3 text-slate-400 hover:border-blue-500 hover:text-blue-400">
              <ArrowUp size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Harold. All rights reserved.</p>
          <p>Designed and developed with React and TypeScript.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
