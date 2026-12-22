
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  BriefcaseBusiness,
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#30251F] px-6 pb-24 pt-36 lg:px-10"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#795548]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#C47758]/15 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#D8C3A5]/20 bg-[#795548]/20 px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-[#C47758]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D8C3A5]">
              Software Engineering & AI Evaluation
            </span>
          </div>

          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.12] tracking-tight text-[#F7F2E8] sm:text-6xl lg:text-7xl">
            Building software.
            <br />
            <span className="text-[#D99576]">
              Evaluating intelligence.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#D8C3A5] sm:text-lg">
            I work at the intersection of software development, analytical
            problem-solving, and artificial intelligence. I build practical
            digital products and assess AI-generated outputs for accuracy,
            reasoning, and reliability.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#C47758] px-6 py-4 font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#B66A4C]"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#D8C3A5]/60 bg-[#D8C3A5] px-6 py-4 font-bold text-[#30251F] transition-all duration-200 hover:-translate-y-1 hover:border-[#C47758] hover:bg-[#C47758] hover:text-white"
            >
              Contact Me
            </a>

            <a
              href="/Harold-Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md border border-[#D8C3A5]/60 bg-[#D8C3A5] px-6 py-4 font-bold text-[#30251F] transition-all duration-200 hover:-translate-y-1 hover:border-[#C47758] hover:bg-[#C47758] hover:text-white"
            >
              Download CV
              <ArrowDown size={17} />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/HaroldAll"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-[#D8C3A5] transition hover:text-[#D99576]"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/harold-osagiede/"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-[#D8C3A5] transition hover:text-[#D99576]"
            >
              LinkedIn
            </a>

            <span className="h-5 w-px bg-[#D8C3A5]/30" />

            <span className="text-sm text-[#D8C3A5]/80">
              Based in Nigeria · Available for remote opportunities
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="relative rounded-2xl border border-[#D8C3A5]/20 bg-[#3B2D25] p-7 shadow-2xl shadow-black/30 sm:p-8">
            <div className="mb-9 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8C3A5]">
                Professional Focus
              </span>

              <span className="rounded-full border border-[#C47758]/40 bg-[#C47758]/15 px-3 py-1 text-xs font-semibold text-[#E7A487]">
                Portfolio
              </span>
            </div>

            <div className="mb-5 flex items-start gap-4 rounded-xl border border-[#D8C3A5]/10 bg-[#F7F2E8]/[0.04] p-5">
              <div className="rounded-lg bg-[#795548]/40 p-3 text-[#D8C3A5]">
                <Code2 size={25} />
              </div>

              <div>
                <h3 className="font-sans text-base font-bold text-[#F7F2E8]">
                  Software Engineering
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#D8C3A5]/80">
                  React, TypeScript, Python, Django, REST APIs and product
                  development.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-[#D8C3A5]/10 bg-[#F7F2E8]/[0.04] p-5">
              <div className="rounded-lg bg-[#C47758]/20 p-3 text-[#D99576]">
                <BrainCircuit size={25} />
              </div>

              <div>
                <h3 className="font-sans text-base font-bold text-[#F7F2E8]">
                  AI & LLM Evaluation
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#D8C3A5]/80">
                  Output quality assessment, instruction adherence,
                  reasoning analysis and factual verification.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#D8C3A5]/20 pt-7">
              <div className="flex items-center gap-2 text-[#D99576]">
                <BriefcaseBusiness size={16} />
                <p className="text-xs font-bold uppercase tracking-[0.16em]">
                  Featured Project
                </p>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-semibold text-[#F7F2E8]">
                PayMII
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#D8C3A5]/80">
                A payroll and workforce management platform currently in
                development, designed to simplify employee administration
                and payroll operations.
              </p>

              <a
                href="https://github.com/HaroldAll/PayMII"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#D99576] transition hover:text-[#F7F2E8]"
              >
                View project repository
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-3 rounded-xl border border-[#D8C3A5]/20 bg-[#F7F2E8] p-4 shadow-xl sm:-left-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-[#D8C3A5]/40 p-2 text-[#795548]">
                <ArrowDown size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#766B61]">
                  My Approach
                </p>
                <p className="text-sm font-extrabold text-[#30251F]">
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
