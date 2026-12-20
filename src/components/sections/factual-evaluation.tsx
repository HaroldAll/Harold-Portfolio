
import {
  CheckCircle2,
  XCircle,
  FileSearch,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react'

const scores = [
  { criterion: 'Factual accuracy', a: '5/5', b: '1/5' },
  { criterion: 'Source fidelity', a: '5/5', b: '1/5' },
  { criterion: 'Numerical accuracy', a: '5/5', b: '1/5' },
  { criterion: 'Contextual interpretation', a: '5/5', b: '2/5' },
  { criterion: 'Avoidance of fabrication', a: '5/5', b: '1/5' },
]

function FactualEvaluation() {
  return (
    <section
      id="factual-evaluation"
      className="bg-[#080d18] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            AI Evaluation Case Study
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
            Does the answer match
            <span className="text-blue-500"> the evidence?</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-slate-400">
            This demonstration examines factual accuracy, numerical
            consistency, source fidelity, and the ability to distinguish
            documented information from unsupported conclusions.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-white/10 bg-[#101827] p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <FileSearch size={24} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Evaluation Task
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">
                Source-based factual verification
              </h3>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1220] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Supplied Source
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              A company reported revenue of ₦12 million in the first
              quarter and ₦15 million in the second quarter of the year.
              Operating expenses were ₦8 million in the first quarter
              and ₦10 million in the second quarter. The report does not
              provide information about net profit, customer growth,
              or the causes of the revenue changes.
            </p>

            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                User Prompt
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-200">
                Summarise the company's quarterly revenue and operating
                expenses. Calculate the percentage increase in revenue
                from the first quarter to the second quarter. Do not
                invent information or make claims unsupported by the
                supplied source.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-500/20 bg-green-500/[0.03] p-6">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white">Response A</h4>
                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                  Evidence-based
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
                <p>First-quarter revenue was ₦12 million, while second-quarter revenue was ₦15 million.</p>
                <p>Operating expenses increased from ₦8 million to ₦10 million.</p>
                <p>
                  Revenue increased by ₦3 million, representing a 25%
                  increase from the first quarter.
                </p>
                <p>
                  The source does not provide enough information to
                  determine net profit or explain the reasons for the
                  revenue increase.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-400">
                <CheckCircle2 size={18} />
                Claims supported by the source
              </div>
            </div>

            <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.03] p-6">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white">Response B</h4>
                <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
                  Contains Fabrications
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
                <p>First-quarter revenue was ₦12 million and second-quarter revenue was ₦15 million.</p>
                <p>Revenue increased by 30% during the second quarter.</p>
                <p>The company achieved a net profit of ₦5 million.</p>
                <p>The increase was caused by successful marketing campaigns and improved customer retention.</p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-red-400">
                <XCircle size={18} />
                Unsupported figures and explanations
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-6">
            <h4 className="font-bold text-white">
              Independent Calculation
            </h4>

            <div className="mt-5 space-y-3 font-mono text-sm text-slate-300">
              <p>Revenue increase = ₦15m − ₦12m</p>
              <p>Revenue increase = ₦3m</p>
              <p>Percentage increase = (3 ÷ 12) × 100</p>
              <p className="font-bold text-blue-400">
                Percentage increase = 25%
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-white">
              Comparative Evaluation Rubric
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Each criterion is scored from 1 to 5. Scores are
              illustrative evaluator judgments based on the supplied
              source and task requirements.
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
                  {scores.map((score) => (
                    <tr key={score.criterion} className="border-b border-white/5">
                      <td className="px-4 py-4 text-slate-300">{score.criterion}</td>
                      <td className="px-4 py-4 font-semibold text-green-400">{score.a}</td>
                      <td className="px-4 py-4 font-semibold text-red-400">{score.b}</td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr className="bg-white/[0.03]">
                    <td className="px-4 py-4 font-bold text-white">Total</td>
                    <td className="px-4 py-4 font-bold text-green-400">25/25</td>
                    <td className="px-4 py-4 font-bold text-red-400">6/25</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-500/20 bg-green-500/[0.04] p-6">
              <div className="flex items-center gap-2 text-green-400">
                <ShieldCheck size={20} />
                <h4 className="font-bold">Evaluator Verdict</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Response A is preferred because its calculations are
                correct, its figures match the supplied source, and it
                explicitly recognises the limits of the available evidence.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-6">
              <div className="flex items-center gap-2 text-amber-400">
                <AlertTriangle size={20} />
                <h4 className="font-bold">Critical Finding</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Response B reports an incorrect percentage increase,
                invents net profit, and attributes the revenue change
                to causes absent from the source. These are substantive
                factual reliability failures.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-5">
            <p className="text-sm leading-7 text-slate-400">
              <span className="font-semibold text-white">
                Sample classification:
              </span>{' '}
              Self-initiated portfolio demonstration using hypothetical
              business data and responses. Scores are illustrative and
              are not derived from a professional benchmark dataset.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FactualEvaluation
