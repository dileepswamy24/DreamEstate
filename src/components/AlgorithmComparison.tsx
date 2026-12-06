import { ALGORITHM_COMPARISON_DATA } from '../data/marketData';

export function AlgorithmComparison() {
  return (
    <section aria-labelledby="algorithm-comparison-heading" className="py-8 border-b border-[#E5E2DC]">
      <h2
        id="algorithm-comparison-heading"
        className="font-serif text-2xl font-medium text-[#1C1B18] leading-snug"
      >
        2. Algorithm Comparison &amp; Evaluation
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-[#5C5A54] max-w-[68ch]">
        Three supervised regression algorithms were evaluated on the cleaned Bengaluru housing
        reference dataset using held-out validation splits. The figures below represent illustrative
        academic reference benchmarks.
      </p>

      <div className="mt-6 overflow-x-auto border border-[#E5E2DC] rounded-[4px]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#FAF9F6] border-b border-[#E5E2DC] text-xs font-medium text-[#5C5A54]">
              <th scope="col" className="py-3 px-4">
                Algorithm
              </th>
              <th scope="col" className="py-3 px-4 text-right whitespace-nowrap">
                R² Score
              </th>
              <th scope="col" className="py-3 px-4 text-right whitespace-nowrap">
                MAE
              </th>
              <th scope="col" className="py-3 px-4 text-right whitespace-nowrap">
                RMSE
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E2DC] text-sm">
            {ALGORITHM_COMPARISON_DATA.map((row) => (
              <tr
                key={row.algorithm}
                className={row.selected ? 'bg-[#F2F6F4]' : 'bg-white'}
              >
                <td className="py-3.5 px-4">
                  <span
                    className={
                      row.selected
                        ? 'font-medium text-[#2D5A4C]'
                        : 'font-normal text-[#1C1B18]'
                    }
                  >
                    {row.algorithm}
                  </span>
                </td>
                <td
                  className={`py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                    row.selected ? 'font-medium text-[#2D5A4C]' : 'text-[#1C1B18]'
                  }`}
                >
                  {row.r2Score}
                </td>
                <td
                  className={`py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                    row.selected ? 'font-medium text-[#2D5A4C]' : 'text-[#1C1B18]'
                  }`}
                >
                  {row.mae}
                </td>
                <td
                  className={`py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                    row.selected ? 'font-medium text-[#2D5A4C]' : 'text-[#1C1B18]'
                  }`}
                >
                  {row.rmse}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-[#1C1B18] max-w-[68ch]">
        Random Forest Regressor is selected as the reference model because it provides the
        strongest R² score and lowest error values among the three compared algorithms.
      </p>

      <p className="mt-2.5 text-xs leading-relaxed text-[#5C5A54] max-w-[68ch]">
        Note: Evaluation metrics shown above are illustrative academic reference results. The
        interactive Valuation Calculator runs a deterministic, model-inspired estimation engine
        designed to mirror non-linear locality, area, configuration, and depreciation behavior in
        the browser.
      </p>
    </section>
  );
}
