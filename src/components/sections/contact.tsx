import {
  MapPin,
  ArrowUpRight,
  MessageSquare,
} from 'lucide-react'

const contactLinks = [
  {
    label: 'Email',
    value: 'Your professional email',
    href: 'mailto:your-email@example.com',
  },
  {
    label: 'GitHub',
    value: 'View my repositories',
    href: 'https://github.com/',
  },
  {
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: 'https://www.linkedin.com/',
  },
]

function Contact() {
  return (
    <section id="contact" className="bg-[#0b1220] px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
              Get In Touch
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
              Let's build something
              <span className="text-blue-500"> meaningful.</span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              I am open to opportunities in software development, AI evaluation,
              technical analysis, and product-related work.
            </p>

            <div className="mt-10 flex items-center gap-3 text-slate-400">
              <MapPin size={20} className="text-blue-400" />
              <span className="text-sm">Nigeria · Open to remote opportunities</span>
            </div>

            <a
              href="mailto:your-email@example.com"
              className="mt-10 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500"
            >
              Send Me an Email
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101827] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Contact Information</h3>
                <p className="mt-1 text-sm text-slate-500">Choose your preferred channel.</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === 'Email' ? undefined : '_blank'}
                  rel={link.label === 'Email' ? undefined : 'noreferrer'}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-blue-500/40"
                >
                  <div>
                    <p className="font-semibold text-white">{link.label}</p>
                    <p className="mt-1 text-xs text-slate-500">{link.value}</p>
                  </div>
                  <ArrowUpRight size={18} className="shrink-0 text-slate-500" />
                </a>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-7">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                Professional Interests
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  'Software Engineering',
                  'AI Evaluation',
                  'Remote Work',
                  'Product Development',
                ].map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs text-blue-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
