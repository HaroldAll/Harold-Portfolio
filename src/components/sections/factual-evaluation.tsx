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
      className="bg-[#D8C3A5] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            AI Evaluation Case Study
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#30251F] sm:text-5xl">
            Does the answer match
            <span className="text-[#C47758]"> the evidence?</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#766B61]">
            This demonstration examines factual accuracy, numerical
            consistency, source fidelity, and the ability to distinguish
            documented information from unsupported conclusions.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-[#E5D9C9] bg-[#F7F2E8] p-8 shadow-sm sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
              <FileSearch size={24} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C47758]">
                Evaluation Task
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#30251F]">
                Source-based factual verification
              </h3>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#E5D9C9] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#795548]">
              Supplied Source
            </p>

            <p className="mt-4 text-sm leading-8 text-[#5F554D]">
              A company reported revenue of ₦12 million in the first
              quarter and ₦15 million in the second quarter of the year.
              Operating expenses were ₦8 million in the first quarter
              and ₦10 million in the second quarter. The report does not
              provide information about net profit, customer growth,
              or the causes of the revenue changes.
            </p>

            <div className="mt-6 border-t border-[#E5D9C9] pt-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#795548]">
                User Prompt
              </p>

              <p className="mt-4 text-sm leading-8 text-[#30251F]">
                Summarise the company's quarterly revenue and operating
                expenses. Calculate the percentage increase in revenue
                from the first quarter to the second quarter. Do not
                invent information or make claims unsupported by the
                supplied source.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-700/20 bg-green-700/[0.04] p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-[#30251F]">Response A</h4>
                <span className="rounded-full bg-green-700/10 px-3 py-1 text-xs font-semibold text-green-800">
                  Evidence-based
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#5F554D]">
                <p>
                  First-quarter revenue was ₦12 million, while
                  second-quarter revenue was ₦15 million.
                </p>
                <p>
                  Operating expenses increased from ₦8 million to
                  ₦10 million.
                </p>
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

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-800">
                <CheckCircle2 size={18} />
                Claims supported by the source
              </div>
            </div>

            <div className="rounded-2xl border border-red-700/20 bg-red-700/[0.04] p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-[#30251F]">Response B</h4>
                <span className="rounded-full bg-red-700/10 px-3 py-1 text-xs font-semibold text-red-800">
                  Contains Fabrications
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#5F554D]">
                <p>
                  First-quarter revenue was ₦12 million and second-quarter
                  revenue was ₦15 million.
                </p>
                <p>
                  Revenue increased by 30% during the second quarter.
                </p>
                <p>
                  The company achieved a net profit of ₦5 million.
                </p>
                <p>
                  The increase was caused by successful marketing
                  campaigns and improved customer retention.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-red-800">
                <XCircle size={18} />
                Unsupported figures and explanations
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#D8C3A5] bg-[#EFE7DA] p-6">
            <h4 className="font-bold text-[#30251F]">
              Independent Calculation
            </h4>

            <div className="mt-5 space-y-3 font-mono text-sm text-[#5F554D]">
              <p>Revenue increase = ₦15m − ₦12m</p>
              <p>Revenue increase = ₦3m</p>
              <p>Percentage increase = (3 ÷ 12) × 100</p>
              <p className="font-bold text-[#C47758]">
                Percentage increase = 25%
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-[#30251F]">
              Comparative Evaluation Rubric
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#766B61]">
              Each criterion is scored from 1 to 5. Scores are
              illustrative evaluator judgments based on the supplied
              source and task requirements.
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5D9C9]">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-[#EFE7DA]">
                  <tr className="border-b border-[#E5D9C9] text-[#795548]">
                    <th className="px-4 py-4">Criterion</th>
                    <th className="px-4 py-4">Response A</th>
                    <th className="px-4 py-4">Response B</th>
                  </tr>
                </thead>

                <tbody className="bg-white">
                  {scores.map((score) => (
                    <tr
                      key={score.criterion}
                      className="border-b border-[#E5D9C9]"
                    >
                      <td className="px-4 py-4 text-[#5F554D]">
                        {score.criterion}
                      </td>
                      <td className="px-4 py-4 font-semibold text-green-800">
                        {score.a}
                      </td>
                      <td className="px-4 py-4 font-semibold text-red-800">
                        {score.b}
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot className="bg-[#EFE7DA]">
                  <tr>
                    <td className="px-4 py-4 font-bold text-[#30251F]">
                      Total
                    </td>
                    <td className="px-4 py-4 font-bold text-green-800">
                      25/25
                    </td>
                    <td className="px-4 py-4 font-bold text-red-800">
                      6/25
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-700/20 bg-green-700/[0.04] p-6">
              <div className="flex items-center gap-2 text-green-800">
                <ShieldCheck size={20} />
                <h4 className="font-bold">Evaluator Verdict</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#5F554D]">
                Response A is preferred because its calculations are
                correct, its figures match the supplied source, and it
                explicitly recognises the limits of the available evidence.
              </p>
            </div>

            <div className="rounded-2xl border border-[#C47758]/30 bg-[#C47758]/[0.06] p-6">
              <div className="flex items-center gap-2 text-[#A65D40]">
                <AlertTriangle size={20} />
                <h4 className="font-bold">Critical Finding</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#5F554D]">
                Response B reports an incorrect percentage increase,
                invents net profit, and attributes the revenue change
                to causes absent from the source. These are substantive
                factual reliability failures.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#E5D9C9] bg-white p-5">
            <p className="text-sm leading-7 text-[#766B61]">
              <span className="font-semibold text-[#30251F]">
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