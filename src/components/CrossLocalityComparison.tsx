import { useMemo } from 'react';
import { LOCALITIES_SORTED_BY_RATE } from '../data/marketData';
import {
  calculatePropertyValuation,
  PropertyInputs,
} from '../engine/pricingEngine';
import {
  formatArea,
  formatIndianCurrency,
  formatRupeesPerSqFt,
  formatSignedPercent,
} from '../utils/formatters';

interface CrossLocalityComparisonProps {
  inputs: PropertyInputs;
  currentEstimatedPrice: number;
  onSelectLocality: (localityId: string) => void;
}

export function CrossLocalityComparison({
  inputs,
  currentEstimatedPrice,
  onSelectLocality,
}: CrossLocalityComparisonProps) {
  const comparisons = useMemo(() => {
    return LOCALITIES_SORTED_BY_RATE.map((locality) => {
      const valuation = calculatePropertyValuation({
        ...inputs,
        localityId: locality.id,
      });
      const deltaPct =
        currentEstimatedPrice > 0
          ? ((valuation.estimatedPrice - currentEstimatedPrice) /
              currentEstimatedPrice) *
            100
          : 0;
      return {
        locality,
        valuation,
        deltaPct,
      };
    });
  }, [inputs, currentEstimatedPrice]);

  const highestPrice = comparisons[0]?.valuation.estimatedPrice ?? 1;
  const bhkLabel = inputs.bhk === 4 ? '4+ BHK' : `${inputs.bhk} BHK`;
  const bathLabel = inputs.bathrooms === 4 ? '4+ Bath' : `${inputs.bathrooms} Bath`;
  const ageLabel = inputs.propertyAge === 0 ? 'New' : `${inputs.propertyAge} yrs`;

  return (
    <section
      aria-labelledby="cross-locality-heading"
      className="bg-white border border-[#E5E2DC] rounded-[4px] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E5E2DC]">
        <div>
          <h2
            id="cross-locality-heading"
            className="font-serif text-[22px] font-medium text-[#1C1B18] leading-snug"
          >
            Same Specification Across Bengaluru
          </h2>
          <p className="mt-1 text-xs text-[#5C5A54]">
            Estimated valuation for a {formatArea(inputs.builtUpArea)} sq. ft., {bhkLabel},{' '}
            {bathLabel}, {ageLabel} residence across all ten localities. Click any row to switch.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y divide-[#E5E2DC]/70 md:divide-y-0">
        {comparisons.map(({ locality, valuation, deltaPct }) => {
          const isCurrent = locality.id === inputs.localityId;
          const barWidthPct = Math.max(
            18,
            Math.min(100, (valuation.estimatedPrice / highestPrice) * 100)
          );

          return (
            <button
              key={locality.id}
              type="button"
              onClick={() => onSelectLocality(locality.id)}
              aria-pressed={isCurrent}
              className={`w-full text-left py-3 px-3 -mx-3 rounded-[4px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 ${
                isCurrent ? 'bg-[#F2F6F4]' : 'hover:bg-[#FAF9F6]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <span
                    className={`text-sm ${
                      isCurrent
                        ? 'font-semibold text-[#2D5A4C]'
                        : 'font-medium text-[#1C1B18]'
                    }`}
                  >
                    {locality.name}
                  </span>
                  <span className="ml-2 text-[11px] text-[#5C5A54]">
                    {locality.zone}
                  </span>
                </div>

                <div className="text-right shrink-0 flex items-baseline gap-2.5">
                  <span className="font-mono text-sm font-medium tabular-nums text-[#1C1B18]">
                    {formatIndianCurrency(valuation.estimatedPrice)}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums w-[52px] text-right ${
                      isCurrent ? 'text-[#2D5A4C] font-medium' : 'text-[#5C5A54]'
                    }`}
                  >
                    {isCurrent ? 'Selected' : formatSignedPercent(deltaPct)}
                  </span>
                </div>
              </div>

              <div className="mt-2 flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-[#FAF9F6] border border-[#E5E2DC]/70 rounded-[1px] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-200 ${
                      isCurrent ? 'bg-[#2D5A4C]' : 'bg-[#C8C2B8]'
                    }`}
                    style={{ width: `${barWidthPct}%` }}
                  />
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#5C5A54] shrink-0">
                  {formatRupeesPerSqFt(valuation.adjustedRatePerSqFt)}/sq. ft.
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
