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
      className="bg-[#F7F2E8] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            Software Engineering
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#30251F] sm:text-5xl">
            Writing code is one thing.
            <span className="text-[#C47758]"> Verifying it is another.</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#766B61]">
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
                className="rounded-2xl border border-[#E5D9C9] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C47758]/50 hover:shadow-md"
              >
                <div className="mb-6 inline-flex rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold text-[#30251F]">
                  {skill.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#766B61]">
                  {skill.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E5D9C9] bg-white p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-700/10 p-3 text-red-800">
                <XCircle size={23} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-red-800">
                  Example Defect
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#30251F]">
                  Unsafe input handling
                </h3>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#766B61]">
              Consider a function that calculates a discount without
              validating its input.
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl border border-[#E5D9C9] bg-[#30251F] p-5">
              <pre className="text-sm leading-7 text-red-200">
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

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-red-800">
              <Bug size={17} />
              Potential invalid calculations
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5D9C9] bg-white p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-700/10 p-3 text-green-800">
                <CheckCircle2 size={23} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-green-800">
                  Corrected Implementation
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#30251F]">
                  Validated calculation
                </h3>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#766B61]">
              Validate the inputs before performing the calculation.
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl border border-[#E5D9C9] bg-[#30251F] p-5">
              <pre className="text-sm leading-7 text-green-200">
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

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-800">
              <ShieldCheck size={17} />
              Input validation implemented
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-[#D8C3A5] bg-[#EFE7DA] p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <Code2 className="text-[#C47758]" size={24} />
            <h3 className="text-xl font-bold text-[#30251F]">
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
                <p className="text-2xl font-bold text-[#C47758]">
                  0{index + 1}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#5F554D]">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        <a
          href="#projects"
          className="mt-10 inline-flex items-center gap-2 font-semibold text-[#C47758] transition hover:text-[#795548]"
        >
          Explore my engineering project
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  )
}

export default CodeReview