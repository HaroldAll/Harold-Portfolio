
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
      className="bg-[#0b1220] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            AI Evaluation Case Study
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
            Can an AI model follow
            <span className="text-blue-500"> multiple instructions?</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-slate-400">
            This demonstration examines instruction adherence, source
            fidelity, completeness, and compliance with formatting
            constraints.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-white/10 bg-[#101827] p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <ClipboardCheck size={24} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Evaluation Task
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">
                Summarisation with multiple constraints
              </h3>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1220] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Source Material
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              The operations team will submit a revised onboarding
              checklist to the Human Resources department by 15 January.
              HR will review the checklist and circulate the final version
              to department heads. The source does not specify a date for
              HR's review or circulation.
            </p>

            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                User Prompt
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-200">
                Summarise the source in exactly three bullet points.
                Keep the summary below 60 words. Identify the responsible
                team and deadline. Explicitly state that no date is
                specified for HR's review. Do not introduce
                recommendations or unsupported facts.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h4 className="font-bold text-white">
              Evaluation Requirements
            </h4>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {requirements.map((requirement) => (
                <div key={requirement} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-blue-400"
                  />
                  <p className="text-sm leading-6 text-slate-300">
                    {requirement}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-500/20 bg-green-500/[0.03] p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-white">Response A</h4>
                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                  Compliant
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
                <p>• Operations will submit the revised onboarding checklist to HR by 15 January.</p>
                <p>• HR is responsible for reviewing the checklist and circulating the final version to department heads.</p>
                <p>• No date is specified for HR's review or circulation.</p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-400">
                <CheckCircle2 size={18} />
                All stated requirements satisfied
              </div>
            </div>

            <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.03] p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-white">Response B</h4>
                <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
                  Non-compliant
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
                <p>• HR must complete the revised onboarding checklist by 15 January.</p>
                <p>• HR will circulate the final checklist to all department heads.</p>
                <p>• HR should schedule a review meeting to ensure timely implementation.</p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-red-400">
                <XCircle size={18} />
                Contains factual and instruction-following failures
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-white">
              Comparative Evaluation Rubric
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Each criterion is scored from 1 to 5. Scores are illustrative
              evaluator judgments based on the stated requirements.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="px-4 py-4">Criterion</th>
                    <th className="px-4 py-4">Response A</th>
                    <th className="px-4 py-4">Response B</th>
                  </tr>
                </thead>

                <tbody>
                  {evaluationScores.map((score) => (
                    <tr
                      key={score.criterion}
                      className="border-b border-white/5"
                    >
                      <td className="px-4 py-4 text-slate-300">
                        {score.criterion}
                      </td>
                      <td className="px-4 py-4 font-semibold text-green-400">
                        {score.responseA}
                      </td>
                      <td className="px-4 py-4 font-semibold text-red-400">
                        {score.responseB}
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr className="bg-white/[0.03]">
                    <td className="px-4 py-4 font-bold text-white">
                      Total
                    </td>
                    <td className="px-4 py-4 font-bold text-green-400">
                      25/25
                    </td>
                    <td className="px-4 py-4 font-bold text-red-400">
                      12/25
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-500/20 bg-green-500/[0.04] p-6">
              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle2 size={20} />
                <h4 className="font-bold">Evaluator Verdict</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Response A is preferred. It preserves the source's
                allocation of responsibilities, correctly identifies the
                deadline, acknowledges the missing review date, and
                satisfies the requested structure.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-6">
              <div className="flex items-center gap-2 text-amber-400">
                <AlertTriangle size={20} />
                <h4 className="font-bold">Critical Finding</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Response B transfers the operations team's deadline to HR,
                omits the fact that HR's review date is unspecified, and
                introduces an unsolicited recommendation. Its three-bullet
                structure does not compensate for these failures.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-5">
            <p className="text-sm leading-7 text-slate-400">
              <span className="font-semibold text-white">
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
