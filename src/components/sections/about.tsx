import {
  Scale,
  Code2,
  BrainCircuit,
  BriefcaseBusiness,
} from 'lucide-react'

const strengths = [
  {
    icon: Scale,
    title: 'Legal & Analytical Thinking',
    description:
      'Legal training and research experience developed my ability to interpret complex information, examine evidence, identify inconsistencies, and construct logical conclusions.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    description:
      'I build web applications and explore backend systems, APIs, databases, and practical software architecture.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Evaluation',
    description:
      'I assess AI-generated responses for factual accuracy, instruction adherence, relevance, reasoning quality, and completeness.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Product & Compliance',
    description:
      'My experience includes compliance monitoring, policy development, team supervision, and translating requirements into practical processes.',
  },
]

function About() {
  return (
    <section
      id="about"
      className="bg-[#F7F2E8] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            About Me
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#30251F] sm:text-5xl">
            Analytical thinking meets
            <span className="text-[#C47758]">
              {' '}technical execution.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#766B61]">
            My background combines legal training, analytical research,
            compliance, product thinking, and software development. I am
            interested in building useful technology and improving the
            reliability of artificial intelligence systems.
          </p>

          <p className="mt-5 text-base leading-8 text-[#766B61]">
            I approach problems by breaking them into smaller components,
            examining the available evidence, testing possible solutions,
            and refining the result. This approach informs both my software
            projects and my work evaluating AI-generated content.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {strengths.map((strength) => {
            const Icon = strength.icon

            return (
              <div
                key={strength.title}
                className="rounded-2xl border border-[#E5D9C9] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C47758]/60 hover:shadow-lg hover:shadow-[#30251F]/5"
              >
                <div className="mb-6 inline-flex rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#30251F]">
                  {strength.title}
                </h3>

                <p className="mt-4 leading-7 text-[#766B61]">
                  {strength.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About