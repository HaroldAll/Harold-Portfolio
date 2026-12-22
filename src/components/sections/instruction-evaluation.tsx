import {
  CheckCircle2,
  XCircle,
  ClipboardCheck,
  AlertTriangle,
} from 'lucide-react'

const evaluationScores = [
  {
    criterion: 'Instruction adherence',
    responseA: '5/5',
    responseB: '2/5',
  },
  {
    criterion: 'Factual fidelity',
    responseA: '5/5',
    responseB: '2/5',
  },
  {
    criterion: 'Completeness',
    responseA: '5/5',
    responseB: '2/5',
  },
  {
    criterion: 'Avoidance of unsupported claims',
    responseA: '5/5',
    responseB: '1/5',
  },
  {
    criterion: 'Formatting compliance',
    responseA: '5/5',
    responseB: '5/5',
  },
]

const requirements = [
  'Use exactly three bullet points.',
  'Keep the summary below 60 words.',
  'Identify the responsible team and deadline.',
  'State explicitly that HR review has no specified date.',
  'Do not introduce recommendations or unsupported facts.',
]

function InstructionEvaluation() {
  return (
    <section
      id="instruction-evaluation"
      className="bg-[#F7F2E8] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            AI Evaluation Case Study
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#30251F] sm:text-5xl">
            Can an AI model follow
            <span className="text-[#C47758]">
              {' '}multiple instructions?
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#766B61]">
            This demonstration examines instruction adherence, source
            fidelity, completeness, and compliance with formatting
            constraints.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-[#D8C3A5] bg-white p-8 shadow-xl shadow-[#30251F]/5 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
              <ClipboardCheck size={24} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C47758]">
                Evaluation Task
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#30251F]">
                Summarisation with multiple constraints
              </h3>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#E5D9C9] bg-[#F7F2E8] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#795548]">
              Source Material
            </p>

            <p className="mt-4 text-sm leading-8 text-[#30251F]">
              The operations team will submit a revised onboarding
              checklist to the Human Resources department by 15 January.
              HR will review the checklist and circulate the final version
              to department heads. The source does not specify a date for
              HR's review or circulation.
            </p>

            <div className="mt-6 border-t border-[#E5D9C9] pt-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#795548]">
                User Prompt
              </p>

              <p className="mt-4 text-sm leading-8 text-[#30251F]">
                Summarise the source in exactly three bullet points.
                Keep the summary below 60 words. Identify the responsible
                team and deadline. Explicitly state that no date is
                specified for HR's review. Do not introduce
                recommendations or unsupported facts.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#E5D9C9] bg-[#EFE7DA] p-6">
            <h4 className="font-bold text-[#30251F]">
              Evaluation Requirements
            </h4>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {requirements.map((requirement) => (
                <div key={requirement} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-[#C47758]"
                  />
                  <p className="text-sm leading-6 text-[#766B61]">
                    {requirement}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-700/20 bg-green-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-[#30251F]">Response A</h4>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                  Compliant
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#766B61]">
                <p>• Operations will submit the revised onboarding checklist to HR by 15 January.</p>
                <p>• HR is responsible for reviewing the checklist and circulating the final version to department heads.</p>
                <p>• No date is specified for HR's review or circulation.</p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-800">
                <CheckCircle2 size={18} />
                All stated requirements satisfied
              </div>
            </div>

            <div className="rounded-2xl border border-red-700/20 bg-red-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-[#30251F]">Response B</h4>
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">
                  Non-compliant
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#766B61]">
                <p>• HR must complete the revised onboarding checklist by 15 January.</p>
                <p>• HR will circulate the final checklist to all department heads.</p>
                <p>• HR should schedule a review meeting to ensure timely implementation.</p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-red-800">
                <XCircle size={18} />
                Contains factual and instruction-following failures
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-[#30251F]">
              Comparative Evaluation Rubric
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#766B61]">
              Each criterion is scored from 1 to 5. Scores are illustrative
              evaluator judgments based on the stated requirements.
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5D9C9]">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-[#EFE7DA]">
                  <tr className="border-b border-[#D8C3A5] text-[#795548]">
                    <th className="px-4 py-4">Criterion</th>
                    <th className="px-4 py-4">Response A</th>
                    <th className="px-4 py-4">Response B</th>
                  </tr>
                </thead>

                <tbody className="bg-white">
                  {evaluationScores.map((score) => (
                    <tr
                      key={score.criterion}
                      className="border-b border-[#E5D9C9]"
                    >
                      <td className="px-4 py-4 text-[#30251F]">
                        {score.criterion}
                      </td>
                      <td className="px-4 py-4 font-semibold text-green-800">
                        {score.responseA}
                      </td>
                      <td className="px-4 py-4 font-semibold text-red-800">
                        {score.responseB}
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr className="bg-[#F7F2E8]">
                    <td className="px-4 py-4 font-bold text-[#30251F]">
                      Total
                    </td>
                    <td className="px-4 py-4 font-bold text-green-800">
                      25/25
                    </td>
                    <td className="px-4 py-4 font-bold text-red-800">
                      12/25
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-700/20 bg-green-50 p-6">
              <div className="flex items-center gap-2 text-green-800">
                <CheckCircle2 size={20} />
                <h4 className="font-bold">Evaluator Verdict</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#766B61]">
                Response A is preferred. It preserves the source's
                allocation of responsibilities, correctly identifies the
                deadline, acknowledges the missing review date, and
                satisfies the requested structure.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D8C3A5] bg-[#EFE7DA] p-6">
              <div className="flex items-center gap-2 text-[#795548]">
                <AlertTriangle size={20} />
                <h4 className="font-bold">Critical Finding</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#766B61]">
                Response B transfers the operations team's deadline to HR,
                omits the fact that HR's review date is unspecified, and
                introduces an unsolicited recommendation. Its three-bullet
                structure does not compensate for these failures.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#D8C3A5] bg-[#F7F2E8] p-5">
            <p className="text-sm leading-7 text-[#766B61]">
              <span className="font-semibold text-[#30251F]">
                Sample classification:
              </span>{' '}
              Self-initiated portfolio demonstration using hypothetical
              AI-generated responses. Scores are illustrative and are not
              derived from a professional benchmark dataset.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InstructionEvaluation