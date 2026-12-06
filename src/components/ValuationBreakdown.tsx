import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ValuationBreakdownItem } from '../engine/pricingEngine';
import {
  formatRupeesPerSqFt,
  formatSignedPercent,
  formatSignedRateDelta,
} from '../utils/formatters';

interface ValuationBreakdownProps {
  items: ValuationBreakdownItem[];
  adjustedRatePerSqFt: number;
}

export function ValuationBreakdown({
  items,
  adjustedRatePerSqFt,
}: ValuationBreakdownProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border-t border-[#E5E2DC] pt-5">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        aria-controls="valuation-breakdown-panel"
        className="w-full flex items-center justify-between py-1 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 rounded-[2px]"
      >
        <div>
          <span className="block text-sm font-medium text-[#1C1B18] group-hover:text-[#2D5A4C] transition-colors">
            Valuation Breakdown
          </span>
          <span className="block text-xs text-[#5C5A54] mt-0.5">
            Itemized per-square-foot adjustments from the deterministic pricing engine
          </span>
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-[#5C5A54] shrink-0 ml-4 transition-transform duration-150 ${
            isExpanded ? 'rotate-180 text-[#2D5A4C]' : ''
          }`}
        />
      </button>

      {isExpanded && (
        <div id="valuation-breakdown-panel" className="mt-4 pt-3 border-t border-[#E5E2DC]">
          <div className="divide-y divide-[#E5E2DC]/70">
            {items.map((item) => {
              const isBase = item.key === 'base';
              return (
                <div
                  key={item.key}
                  className="py-2.5 flex items-start justify-between gap-4 text-sm"
                >
                  <div className="min-w-0">
                    <div className="text-[#1C1B18] font-medium text-[13px]">{item.label}</div>
                    <div className="text-xs text-[#5C5A54] mt-0.5">{item.detail}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className={`font-mono text-[13px] tabular-nums ${
                        isBase
                          ? 'text-[#1C1B18] font-medium'
                          : item.rateDeltaPerSqFt > 0
                          ? 'text-[#2D5A4C]'
                          : item.rateDeltaPerSqFt < 0
                          ? 'text-[#5C5A54]'
                          : 'text-[#5C5A54]'
                      }`}
                    >
                      {isBase
                        ? `${formatRupeesPerSqFt(item.rateDeltaPerSqFt)} / sq. ft.`
                        : `${formatSignedRateDelta(item.rateDeltaPerSqFt)} / sq. ft.`}
                    </div>
                    {!isBase && (
                      <div className="font-mono text-[11px] tabular-nums text-[#5C5A54] mt-0.5">
                        {formatSignedPercent(item.percentEffect)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="pt-3 mt-1 flex items-center justify-between gap-4">
              <span className="text-[13px] font-medium text-[#1C1B18]">
                Adjusted Unit Rate
              </span>
              <span className="font-mono text-sm font-medium tabular-nums text-[#1C1B18]">
                {formatRupeesPerSqFt(adjustedRatePerSqFt)} / sq. ft.
              </span>
            </div>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#5C5A54]">
            Calculated using a deterministic, Random Forest-inspired estimation engine calibrated to
            illustrative Bengaluru benchmarks rather than a live trained inference server.
          </p>
        </div>
      )}
    </div>
  );
}
