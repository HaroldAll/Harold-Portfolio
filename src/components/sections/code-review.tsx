
import {
  Code2,
  Bug,
  ShieldCheck,
  TestTube2,
  GitBranch,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from 'lucide-react'

const engineeringSkills = [
  {
    icon: Bug,
    title: 'Debugging & Error Resolution',
    description:
      'Investigating runtime errors, TypeScript errors, API failures, and unexpected application behaviour.',
  },
  {
    icon: ShieldCheck,
    title: 'Code Quality & Security',
    description:
      'Reviewing validation, permissions, input handling, maintainability, and potential security weaknesses.',
  },
  {
    icon: TestTube2,
    title: 'Testing & Verification',
    description:
      'Writing and running tests to verify expected behaviour, detect regressions, and validate fixes.',
  },
  {
    icon: GitBranch,
    title: 'Version Control',
    description:
      'Using Git and GitHub to track changes, manage development progress, and maintain project history.',
  },
]

function CodeReview() {
  return (
    <section
      id="code-review"
      className="bg-[#0b1220] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            Software Engineering
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
            Writing code is one thing.
            <span className="text-blue-500"> Verifying it is another.</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-slate-400">
            My development approach goes beyond getting an application to
            run. I focus on identifying defects, understanding their
            underlying causes, implementing corrections, and testing
            the results.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringSkills.map((skill) => {
            const Icon = skill.icon

            return (
              <div
                key={skill.title}
                className="rounded-2xl border border-white/10 bg-[#101827] p-6 transition hover:border-blue-500/40"
              >
                <div className="mb-6 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold text-white">
                  {skill.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {skill.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101827] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-500/10 p-3 text-red-400">
                <XCircle size={23} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-red-400">
                  Example Defect
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Unsafe input handling
                </h3>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Consider a function that calculates a discount without
              validating its input.
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl bg-[#080d18] p-5">
              <pre className="text-sm leading-7 text-red-300">
                <code>{`function calculateDiscount(
  price: number,
  discount: number
) {
  return price - price * discount
}

// No input validation
// Negative prices are accepted
// Invalid discount rates are accepted`}</code>
              </pre>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-red-400">
              <Bug size={17} />
              Potential invalid calculations
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-500/10 p-3 text-green-400">
                <CheckCircle2 size={23} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-green-400">
                  Corrected Implementation
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Validated calculation
                </h3>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Validate the inputs before performing the calculation.
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl bg-[#080d18] p-5">
              <pre className="text-sm leading-7 text-green-300">
                <code>{`function calculateDiscount(
  price: number,
  discount: number
): number {
  if (!Number.isFinite(price) || price < 0) {
    throw new Error('Invalid price')
  }

  if (
    !Number.isFinite(discount) ||
    discount < 0 ||
    discount > 1
  ) {
    throw new Error('Invalid discount rate')
  }

  return price * (1 - discount)
}`}</code>
              </pre>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-400">
              <ShieldCheck size={17} />
              Input validation implemented
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <Code2 className="text-blue-400" size={24} />
            <h3 className="text-xl font-bold text-white">
              My Code Review Process
            </h3>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Inspect the code and understand its intended behaviour.',
              'Identify defects, edge cases, and potential risks.',
              'Implement a correction with a clear technical rationale.',
              'Run relevant tests and verify the expected behaviour.',
            ].map((step, index) => (
              <div key={step}>
                <p className="text-2xl font-black text-blue-400">
                  0{index + 1}
                </p>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        <a
          href="#projects"
          className="mt-10 inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:text-blue-300"
        >
          Explore my engineering project
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  )
}

export default CodeReview
