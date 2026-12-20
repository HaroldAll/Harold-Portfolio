
import {
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Scale,
  Search,
  Target,
} from 'lucide-react'

const evaluationCriteria = [
  {
    icon: Target,
    title: 'Instruction Adherence',
    description:
      'Determining whether an AI response follows the user’s instructions, constraints, requested format, and intended objective.',
  },
  {
    icon: CheckCircle2,
    title: 'Factual Accuracy',
    description:
      'Checking claims against reliable information, identifying fabricated details, and distinguishing evidence from unsupported assertions.',
  },
  {
    icon: BrainCircuit,
    title: 'Reasoning Quality',
    description:
      'Assessing logical consistency, relevance, completeness, and whether conclusions are supported by the available information.',
  },
  {
    icon: Search,
    title: 'Contextual Relevance',
    description:
      'Evaluating whether a response addresses the actual question and uses the surrounding context appropriately.',
  },
  {
    icon: Scale,
    title: 'Objectivity and Consistency',
    description:
      'Identifying contradictions, misleading framing, unsupported assumptions, and inconsistent judgments.',
  },
  {
    icon: ClipboardCheck,
    title: 'Response Quality',
    description:
      'Reviewing clarity, organisation, usefulness, and compliance with the requested output requirements.',
  },
]

const workflow = [
  'Understand the prompt and evaluation requirements.',
  'Examine the generated response against the stated criteria.',
  'Identify factual errors, omissions, and reasoning weaknesses.',
  'Compare alternative responses where applicable.',
  'Document findings and provide a reasoned assessment.',
]

function AIEvaluation() {
  return (
    <section
      id="ai-evaluation"
      className="bg-[#0b1220] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            AI & LLM Evaluation
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
            Evaluating AI beyond
            <span className="text-blue-500"> surface-level answers.</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-slate-400">
            Reliable AI systems require more than fluent responses. They
            require careful assessment of accuracy, instruction adherence,
            reasoning, and contextual relevance.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            My approach combines analytical reasoning, legal research
            discipline, and practical technical experience to examine
            AI-generated outputs systematically.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {evaluationCriteria.map((criterion) => {
            const Icon = criterion.icon

            return (
              <div
                key={criterion.title}
                className="rounded-2xl border border-white/10 bg-[#101827] p-7 transition hover:-translate-y-1 hover:border-blue-500/40"
              >
                <div className="mb-6 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <Icon size={25} />
                </div>

                <h3 className="text-lg font-bold text-white">
                  {criterion.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {criterion.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 grid gap-10 rounded-3xl border border-white/10 bg-[#101827] p-8 sm:p-10 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
              Evaluation Methodology
            </p>

            <h3 className="mt-4 text-3xl font-black text-white">
              A structured approach to response assessment.
            </h3>

            <p className="mt-5 leading-8 text-slate-400">
              Each evaluation begins with the requirements of the task.
              Responses are then examined against relevant quality
              criteria, with findings supported by specific observations.
            </p>
          </div>

          <div>
            <div className="space-y-5">
              {workflow.map((step, index) => (
                <div key={step} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-bold text-blue-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="pt-1 text-sm leading-7 text-slate-300">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
          <p className="text-sm leading-7 text-slate-300">
            <span className="font-bold text-amber-300">
              Portfolio demonstration:
            </span>{' '}
            The evaluation capabilities presented here describe my
            analytical approach and practical learning. Formal professional
            AI data annotation or LLM evaluation employment is not claimed.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AIEvaluation
