import { X } from 'lucide-react';
import { PropertyInputs, ValuationResult } from '../engine/pricingEngine';
import {
  formatArea,
  formatIndianCurrency,
  formatRupeesPerSqFt,
  formatSignedPercent,
} from '../utils/formatters';

export interface SavedScenario {
  id: string;
  inputs: PropertyInputs;
  result: ValuationResult;
}

interface SavedScenariosProps {
  scenarios: SavedScenario[];
  onLoadScenario: (inputs: PropertyInputs) => void;
  onRemoveScenario: (id: string) => void;
  onClearAll: () => void;
}

export function SavedScenarios({
  scenarios,
  onLoadScenario,
  onRemoveScenario,
  onClearAll,
}: SavedScenariosProps) {
  if (scenarios.length === 0) return null;

  const lowestPrice = Math.min(...scenarios.map((s) => s.result.estimatedPrice));

  return (
    <section
      aria-labelledby="saved-scenarios-heading"
      className="bg-white border border-[#E5E2DC] rounded-[4px] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#E5E2DC]">
        <div>
          <h2
            id="saved-scenarios-heading"
            className="font-serif text-[22px] font-medium text-[#1C1B18] leading-snug"
          >
            Saved Valuation Scenarios
          </h2>
          <p className="mt-1 text-xs text-[#5C5A54]">
            Side-by-side comparison of bookmarked property configurations (up to 4). Select any
            row to reload it into the calculator.
          </p>
        </div>

        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-medium text-[#5C5A54] hover:text-[#1C1B18] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 rounded-[2px]"
        >
          Clear All
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E5E2DC] text-[11px] font-medium text-[#5C5A54]">
              <th scope="col" className="py-2.5 pr-4">
                Locality &amp; Specs
              </th>
              <th scope="col" className="py-2.5 px-3 text-right whitespace-nowrap">
                Area
              </th>
              <th scope="col" className="py-2.5 px-3 text-right whitespace-nowrap">
                Unit Rate
              </th>
              <th scope="col" className="py-2.5 px-3 text-right whitespace-nowrap">
                Estimated Value
              </th>
              <th scope="col" className="py-2.5 px-3 text-right whitespace-nowrap">
                vs. Lowest
              </th>
              <th scope="col" className="py-2.5 pl-3 text-right">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E2DC]/80 text-sm">
            {scenarios.map((scenario) => {
              const { inputs, result } = scenario;
              const diffFromLowestPct =
                lowestPrice > 0
                  ? ((result.estimatedPrice - lowestPrice) / lowestPrice) * 100
                  : 0;
              const bhkLabel = inputs.bhk === 4 ? '4+ BHK' : `${inputs.bhk} BHK`;
              const bathLabel = inputs.bathrooms === 4 ? '4+ Bath' : `${inputs.bathrooms} Bath`;
              const ageLabel = inputs.propertyAge === 0 ? 'New' : `${inputs.propertyAge} yrs`;

              return (
                <tr
                  key={scenario.id}
                  className="hover:bg-[#FAF9F6] transition-colors"
                >
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      onClick={() => onLoadScenario(inputs)}
                      className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 rounded-[2px]"
                    >
                      <div className="font-medium text-[#1C1B18] group-hover:text-[#2D5A4C] transition-colors">
                        {result.localityName}
                      </div>
                      <div className="text-xs text-[#5C5A54] mt-0.5">
                        {bhkLabel} · {bathLabel} · {ageLabel}
                      </div>
                    </button>
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-xs tabular-nums text-[#5C5A54] whitespace-nowrap">
                    {formatArea(inputs.builtUpArea)} sq. ft.
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-xs tabular-nums text-[#5C5A54] whitespace-nowrap">
                    {formatRupeesPerSqFt(result.adjustedRatePerSqFt)}/sq. ft.
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-sm font-medium tabular-nums text-[#1C1B18] whitespace-nowrap">
                    {formatIndianCurrency(result.estimatedPrice)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                    {diffFromLowestPct < 0.05 ? (
                      <span className="text-[#2D5A4C] font-medium">Baseline</span>
                    ) : (
                      <span className="text-[#5C5A54]">
                        {formatSignedPercent(diffFromLowestPct)}
                      </span>
                    )}
                  </td>
                  <td className="py-3 pl-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onRemoveScenario(scenario.id)}
                      aria-label={`Remove ${result.localityName} scenario`}
                      className="inline-flex items-center justify-center w-8 h-8 text-[#5C5A54] hover:text-[#1C1B18] hover:bg-[#F2F0EB] rounded-[4px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
