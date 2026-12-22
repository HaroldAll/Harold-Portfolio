import {
  CheckCircle2,
  XCircle,
  ClipboardList,
  Scale,
  BrainCircuit,
  AlertTriangle,
} from 'lucide-react'

const evaluationScores = [
  {
    criterion: 'Factual accuracy',
    responseA: '5/5',
    responseB: '1/5',
  },
  {
    criterion: 'Instruction adherence',
    responseA: '5/5',
    responseB: '5/5',
  },
  {
    criterion: 'Mathematical reasoning',
    responseA: '5/5',
    responseB: '1/5',
  },
  {
    criterion: 'Clarity',
    responseA: '5/5',
    responseB: '5/5',
  },
]

function AICaseStudy() {
  return (
    <section
      id="evaluation-case-study"
      className="bg-[#EFE7DA] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            Practical Evaluation Sample
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#30251F] sm:text-5xl">
            Putting AI responses
            <span className="text-[#C47758]">
              {' '}to the test.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#766B61]">
            A demonstration of how I compare AI-generated answers using
            accuracy, instruction adherence, reasoning, and clarity.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-[#D8C3A5] bg-white p-8 shadow-xl shadow-[#30251F]/5 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
              <ClipboardList size={24} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C47758]">
                Evaluation Task
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#30251F]">
                Numerical reasoning and instruction following
              </h3>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#E5D9C9] bg-[#F7F2E8] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#795548]">
              User Prompt
            </p>

            <p className="mt-4 text-base leading-8 text-[#30251F]">
              A product costs ₦80,000. The seller offers a 15% discount.
              Calculate the discount amount and the final selling price.
              Show your calculations.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-700/20 bg-green-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-[#30251F]">Response A</h4>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                  Accurate
                </span>
              </div>

              <p className="mt-6 text-sm leading-7 text-[#766B61]">
                The discount is 15% of ₦80,000.
              </p>

              <div className="my-4 space-y-2 rounded-xl bg-[#EFE7DA] p-4 font-mono text-sm text-[#30251F]">
                <p>Discount = 0.15 × 80,000</p>
                <p>Discount = ₦12,000</p>
                <p>Final price = 80,000 − 12,000</p>
                <p className="font-bold text-green-800">
                  Final price = ₦68,000
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-800">
                <CheckCircle2 size={18} />
                Correct calculation and conclusion
              </div>
            </div>

            <div className="rounded-2xl border border-red-700/20 bg-red-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-[#30251F]">Response B</h4>
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">
                  Incorrect
                </span>
              </div>

              <p className="mt-6 text-sm leading-7 text-[#766B61]">
                The discount is 15% of ₦80,000.
              </p>

              <div className="my-4 space-y-2 rounded-xl bg-[#EFE7DA] p-4 font-mono text-sm text-[#30251F]">
                <p>Discount = 0.15 × 80,000</p>
                <p>Discount = ₦8,000</p>
                <p>Final price = 80,000 − 8,000</p>
                <p className="font-bold text-red-800">
                  Final price = ₦72,000
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-red-800">
                <XCircle size={18} />
                Incorrect mathematical result
              </div>
            </div>
          </div>

          <div className="mt-12">
            <div className="flex items-center gap-3">
              <Scale className="text-[#C47758]" size={23} />
              <h3 className="text-xl font-bold text-[#30251F]">
                Evaluation Rubric
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-[#766B61]">
              Each criterion is scored from 1 to 5. These are illustrative
              evaluator-assigned scores for this demonstration.
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5D9C9]">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-[#EFE7DA]">
                  <tr className="border-b border-[#D8C3A5] text-[#795548]">
                    <th className="px-4 py-4 font-semibold">Criterion</th>
                    <th className="px-4 py-4 font-semibold">Response A</th>
                    <th className="px-4 py-4 font-semibold">Response B</th>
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
                      20/20
                    </td>
                    <td className="px-4 py-4 font-bold text-red-800">
                      12/20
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
                Response A is preferred because it follows the instruction,
                applies the correct percentage, shows the calculation, and
                reaches the correct final price.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D8C3A5] bg-[#F7F2E8] p-6">
              <div className="flex items-center gap-2 text-[#795548]">
                <AlertTriangle size={20} />
                <h4 className="font-bold">Important Observation</h4>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#766B61]">
                Response B is clearly written and follows the requested
                format, but its arithmetic is wrong. Fluency does not
                establish factual or mathematical correctness.
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#D8C3A5] bg-[#F7F2E8] p-5">
            <BrainCircuit className="mt-1 shrink-0 text-[#C47758]" size={21} />

            <p className="text-sm leading-7 text-[#766B61]">
              <span className="font-semibold text-[#30251F]">
                Sample classification:
              </span>{' '}
              Self-initiated portfolio demonstration using hypothetical
              AI responses. It is not presented as a professional client
              evaluation or benchmark dataset.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AICaseStudy