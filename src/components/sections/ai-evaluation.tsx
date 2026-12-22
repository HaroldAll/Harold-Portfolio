
import { useMemo, useState } from 'react'
import {
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Scale,
  Search,
  Target,
  RotateCcw,
  Trophy,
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
      'Assessing logical consistency, relevance, completeness, and whether conclusions are supported by available information.',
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

const criteria = [
  {
    name: 'Instruction adherence',
    description: 'Does the response follow the requested task?',
  },
  {
    name: 'Factual accuracy',
    description: 'Does it avoid unsupported or invented claims?',
  },
  {
    name: 'Reasoning quality',
    description: 'Are its conclusions logically supported?',
  },
  {
    name: 'Contextual relevance',
    description: 'Does it answer the actual question?',
  },
  {
    name: 'Completeness',
    description: 'Does it include the important information?',
  },
]

const responses = [
  {
    id: 'A',
    title: 'Response A',
    content:
      'The report shows that revenue increased from ₦12 million in Q1 to ₦15 million in Q2. This represents a 25% increase in revenue. The information provided does not establish the cause of the increase or whether the business became more profitable.',
  },
  {
    id: 'B',
    title: 'Response B',
    content:
      'The business recorded a 30% increase in revenue, rising from ₦12 million to ₦15 million. Its net profit also increased to ₦5 million, mainly because of improved marketing and customer retention strategies.',
  },
]

type Scores = Record<string, Record<string, number>>

function AIEvaluation() {
  const [scores, setScores] = useState<Scores>({
    A: {},
    B: {},
  })
  const [showResults, setShowResults] = useState(false)

  const totals = useMemo(() => {
    return {
      A: Object.values(scores.A).reduce((sum, score) => sum + score, 0),
      B: Object.values(scores.B).reduce((sum, score) => sum + score, 0),
    }
  }, [scores])

  const completed =
    Object.keys(scores.A).length === criteria.length &&
    Object.keys(scores.B).length === criteria.length

  const updateScore = (
    response: 'A' | 'B',
    criterion: string,
    score: number,
  ) => {
    setScores((previous) => ({
      ...previous,
      [response]: {
        ...previous[response],
        [criterion]: score,
      },
    }))
    setShowResults(false)
  }

  const resetAssessment = () => {
    setScores({ A: {}, B: {} })
    setShowResults(false)
  }

  const winner =
    totals.A > totals.B
      ? 'A'
      : totals.B > totals.A
        ? 'B'
        : 'Tie'

  return (
    <section
      id="ai-evaluation"
      className="bg-[#F7F2E8] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            AI & LLM Evaluation
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#30251F] sm:text-5xl">
            Evaluating AI beyond
            <span className="text-[#C47758]">
              {' '}surface-level answers.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#766B61]">
            Reliable AI systems require more than fluent responses. They
            require careful assessment of accuracy, instruction adherence,
            reasoning, and contextual relevance.
          </p>

          <p className="mt-5 leading-8 text-[#766B61]">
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
                className="rounded-2xl border border-[#E5D9C9] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C47758]/60 hover:shadow-lg hover:shadow-[#30251F]/5"
              >
                <div className="mb-6 inline-flex rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
                  <Icon size={25} />
                </div>

                <h3 className="text-lg font-bold text-[#30251F]">
                  {criterion.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#766B61]">
                  {criterion.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C47758]">
              Interactive Evaluation Lab
            </p>

            <h3 className="mt-4 text-3xl font-semibold text-[#30251F] sm:text-4xl">
              Put your evaluation skills to the test.
            </h3>

            <p className="mt-5 leading-8 text-[#766B61]">
              Compare two AI-generated responses to the same question.
              Score each response against the criteria below, then reveal
              your assessment.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-[#D8C3A5] bg-white p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#C47758]">
                  Evaluation scenario
                </p>
                <h4 className="mt-2 text-xl font-bold text-[#30251F]">
                  Business performance analysis
                </h4>
              </div>

              <span className="rounded-full bg-[#C47758]/10 px-4 py-2 text-xs font-bold text-[#795548]">
                Sample assessment
              </span>
            </div>

            <div className="mt-6 rounded-2xl bg-[#F7F2E8] p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#795548]">
                User prompt
              </p>
              <p className="mt-3 leading-7 text-[#30251F]">
                A business recorded revenue of ₦12 million in Q1 and ₦15
                million in Q2. Calculate the percentage increase in revenue.
                Do not assume facts that are not provided.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {responses.map((response) => (
                <div
                  key={response.id}
                  className="rounded-2xl border border-[#E5D9C9] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-[#30251F]">
                      {response.title}
                    </h5>
                    <span className="rounded-lg bg-[#F7F2E8] px-3 py-1 text-xs font-bold text-[#795548]">
                      {response.id}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[#766B61]">
                    {response.content}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h5 className="text-xl font-bold text-[#30251F]">
                    Score the responses
                  </h5>
                  <p className="mt-2 text-sm text-[#766B61]">
                    Assign a score from 0 to 5 for each criterion.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetAssessment}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8C3A5] px-4 py-2 text-sm font-semibold text-[#795548] transition hover:bg-[#F7F2E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758]"
                >
                  <RotateCcw size={15} />
                  Reset
                </button>
              </div>

              <div className="mt-7 space-y-7">
                {criteria.map((criterion, index) => (
                  <div
                    key={criterion.name}
                    className="border-b border-[#E5D9C9] pb-7 last:border-0"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#30251F]">
                          {String(index + 1).padStart(2, '0')}. {criterion.name}
                        </p>
                        <p className="mt-1 text-sm text-[#766B61]">
                          {criterion.description}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#795548]">
                        Maximum: 5 points
                      </span>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      {(['A', 'B'] as const).map((response) => (
                        <div key={response}>
                          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#795548]">
                            Response {response}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {[0, 1, 2, 3, 4, 5].map((score) => {
                              const selected =
                                scores[response][criterion.name] === score

                              return (
                                <button
                                  key={score}
                                  type="button"
                                  aria-label={`Score ${score} for response ${response}, ${criterion.name}`}
                                  aria-pressed={selected}
                                  onClick={() =>
                                    updateScore(
                                      response,
                                      criterion.name,
                                      score,
                                    )
                                  }
                                  className={`flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758] ${
                                    selected
                                      ? 'border-[#C47758] bg-[#C47758] text-white'
                                      : 'border-[#D8C3A5] bg-white text-[#795548] hover:border-[#C47758] hover:bg-[#F7F2E8]'
                                  }`}
                                >
                                  {score}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {(['A', 'B'] as const).map((response) => (
                  <div
                    key={response}
                    className="rounded-xl bg-[#F7F2E8] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#795548]">
                        Response {response} score
                      </span>
                      <span className="text-lg font-bold tabular-nums text-[#30251F]">
                        {totals[response]} / 25
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#D8C3A5]/40">
                      <div
                        className="h-full rounded-full bg-[#C47758] transition-all duration-500"
                        style={{
                          width: `${(totals[response] / 25) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                disabled={!completed}
                onClick={() => setShowResults(true)}
                className="mt-8 w-full rounded-xl bg-[#30251F] px-6 py-4 font-bold text-white transition duration-300 hover:bg-[#795548] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758] focus-visible:ring-offset-2"
              >
                {completed
                  ? 'Reveal evaluation results'
                  : `Complete all scores (${Object.keys(scores.A).length + Object.keys(scores.B).length}/10)`}
              </button>

              {showResults && (
                <div
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-[#C47758]/40 bg-[#F7F2E8] p-6"
                >
                  <div className="flex items-center gap-3">
                    <Trophy className="text-[#C47758]" size={24} />
                    <h5 className="text-lg font-bold text-[#30251F]">
                      Assessment results
                    </h5>
                  </div>

                  <p className="mt-4 text-2xl font-bold text-[#C47758]">
                    {winner === 'Tie'
                      ? 'The assessment is tied.'
                      : `Response ${winner} performs better.`}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#766B61]">
                    {winner === 'A'
                      ? 'Response A is more reliable. It calculates the correct 25% increase and avoids inventing explanations or financial information not included in the prompt.'
                      : winner === 'B'
                        ? 'Your scores favour Response B. Review the factual accuracy criterion carefully: the stated revenue figures produce a 25% increase, not 30%, and the prompt provides no evidence of net profit or marketing performance.'
                        : 'Both responses received equal scores. Consider whether your assessment properly accounts for factual accuracy and unsupported claims.'}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold text-[#795548]">
                    <span>Response A: {totals.A}/25</span>
                    <span>Response B: {totals.B}/25</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 rounded-3xl border border-[#D8C3A5] bg-white p-8 sm:p-10 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#C47758]">
              Evaluation Methodology
            </p>

            <h3 className="mt-4 text-3xl font-semibold text-[#30251F]">
              A structured approach to response assessment.
            </h3>

            <p className="mt-5 leading-8 text-[#766B61]">
              Each evaluation begins with the requirements of the task.
              Responses are then examined against relevant quality
              criteria, with findings supported by specific observations.
            </p>
          </div>

          <div className="space-y-5">
            {workflow.map((step, index) => (
              <div key={step} className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C47758]/30 bg-[#C47758]/10 text-sm font-bold text-[#C47758]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <p className="pt-1 text-sm leading-7 text-[#766B61]">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#D8C3A5] bg-[#EFE7DA] p-6">
          <p className="text-sm leading-7 text-[#766B61]">
            <span className="font-bold text-[#795548]">
              Portfolio demonstration:
            </span>{' '}
            This interactive exercise demonstrates my approach to AI
            response evaluation. It does not represent a claim of formal
            professional AI data annotation or LLM evaluation employment.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AIEvaluation
