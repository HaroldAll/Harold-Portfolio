
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  BrainCircuit,
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080d18] px-6 pb-20 pt-32 lg:px-10"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
              Software Engineering & AI Evaluation
            </span>
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Building software.
            <br />
            <span className="text-blue-500">
              Evaluating intelligence.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
            I work at the intersection of software development, analytical
            problem-solving, and artificial intelligence. I build practical
            digital products and assess AI-generated outputs for accuracy,
            reasoning, and reliability.
          </p>

          
<div className="mt-10 flex flex-wrap gap-4">
  <a
    href="#projects"
    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500"
  >
    Explore My Work
    <ArrowUpRight size={18} />
  </a>

  <a
    href="#contact"
    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-4 font-semibold text-white transition hover:border-blue-400 hover:text-blue-400"
  >
    Contact Me
  </a>

  <a
    href="/Harold-Resume.pdf"
    download
    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-4 font-semibold text-white transition hover:border-blue-400 hover:text-blue-400"
  >
    Download CV
  </a>
</div>

          <div className="mt-12 flex flex-wrap items-center gap-5">
            <a
             href="https://github.com/HaroldAll"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              LinkedIn
            </a>

            <span className="h-5 w-px bg-white/15" />

            <span className="text-sm text-slate-500">
              Based in Nigeria · Available for remote opportunities
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-3xl bg-blue-600/10 blur-2xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#101827] p-7 shadow-2xl shadow-black/30">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-sm font-semibold tracking-widest text-slate-400">
                CORE FOCUS
              </span>

              <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                Active
              </span>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-5">
                <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400">
                  <Code2 size={26} />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Software Engineering
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    React, TypeScript, Python, Django, REST APIs and product
                    development.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-5">
                <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">
                  <BrainCircuit size={26} />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    AI & LLM Evaluation
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Output quality assessment, instruction adherence,
                    reasoning analysis and factual verification.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Current Featured Project
              </p>

              <h3 className="mt-3 text-2xl font-black text-white">
                PayMII
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                A payroll and workforce management platform currently in
                development.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-5 rounded-xl border border-white/10 bg-[#172235] p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-500/15 p-2 text-green-400">
                <ArrowDown size={18} />
              </div>

              <div>
                <p className="text-xs text-slate-500">Approach</p>
                <p className="text-sm font-bold text-white">
                  Build · Test · Improve
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
