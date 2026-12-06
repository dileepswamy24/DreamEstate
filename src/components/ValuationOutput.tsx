import { useState } from 'react';
import { Bookmark, Check, Copy, Download } from 'lucide-react';
import { PropertyInputs, ValuationResult } from '../engine/pricingEngine';
import {
  formatArea,
  formatIndianCurrency,
  formatRupeesPerSqFt,
  formatSignedPercent,
} from '../utils/formatters';
import { ValuationBreakdown } from './ValuationBreakdown';

interface ValuationOutputProps {
  inputs: PropertyInputs;
  result: ValuationResult;
  calculationPulse: number;
  isScenarioSaved: boolean;
  canSaveMoreScenarios: boolean;
  onSaveScenario: () => void;
}

export function ValuationOutput({
  inputs,
  result,
  calculationPulse,
  isScenarioSaved,
  canSaveMoreScenarios,
  onSaveScenario,
}: ValuationOutputProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const maxComparisonRate = Math.max(result.adjustedRatePerSqFt, result.baseRatePerSqFt, 1);
  const estimatedBarWidth = Math.max(
    12,
    Math.min(100, (result.adjustedRatePerSqFt / maxComparisonRate) * 100)
  );
  const medianBarWidth = Math.max(
    12,
    Math.min(100, (result.baseRatePerSqFt / maxComparisonRate) * 100)
  );

  const absBenchmarkDiff = Math.abs(result.benchmarkDiffPercent);
  const comparisonSummary =
    absBenchmarkDiff < 0.05
      ? 'At locality median'
      : result.benchmarkDiffPercent > 0
      ? `${formatSignedPercent(result.benchmarkDiffPercent)} above locality median`
      : `${formatSignedPercent(result.benchmarkDiffPercent)} below locality median`;

  const bhkDisplay = inputs.bhk === 4 ? '4+ BHK' : `${inputs.bhk} BHK`;
  const bathDisplay = inputs.bathrooms === 4 ? '4+ Bath' : `${inputs.bathrooms} Bath`;
  const ageDisplay = inputs.propertyAge === 0 ? 'New' : `${inputs.propertyAge} yrs`;

  const handleCopySummary = async () => {
    const lines = [
      `Dream Estates — Residential Valuation Brief`,
      `Property: ${result.localityName} (${result.localityZone} Bengaluru)`,
      `Specs: ${formatArea(inputs.builtUpArea)} Sq. Ft. | ${bhkDisplay} | ${bathDisplay} | Age: ${ageDisplay}`,
      `Estimated Value: ${formatIndianCurrency(result.estimatedPrice)}`,
      `Illustrative Range (±6%): ${formatIndianCurrency(result.rangeLow)} – ${formatIndianCurrency(result.rangeHigh)}`,
      `Adjusted Unit Rate: ${formatRupeesPerSqFt(result.adjustedRatePerSqFt)} / sq. ft. (${comparisonSummary})`,
      `Locality Benchmark: ${formatRupeesPerSqFt(result.baseRatePerSqFt)} / sq. ft.`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted iframe clipboard permissions
      const textarea = document.createElement('textarea');
      textarea.value = lines.join('\n');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExportCsv = () => {
    const escapeCsv = (value: string | number) => {
      const str = String(value);
      return str.includes(',') || str.includes('"') ? `"${str.replace(/"/g, '""')}"` : str;
    };

    const rows: Array<Array<string | number>> = [
      ['Dream Estates — Valuation Summary'],
      ['Locality', result.localityName],
      ['Bengaluru Zone', result.localityZone],
      ['Built-up Area (Sq. Ft.)', inputs.builtUpArea],
      ['Configuration', bhkDisplay],
      ['Bathrooms', bathDisplay],
      ['Property Age (Years)', inputs.propertyAge],
      ['Estimated Value (INR)', Math.round(result.estimatedPrice)],
      ['Formatted Value', formatIndianCurrency(result.estimatedPrice)],
      ['Range Low (-6%)', formatIndianCurrency(result.rangeLow)],
      ['Range High (+6%)', formatIndianCurrency(result.rangeHigh)],
      ['Adjusted Rate (INR / Sq. Ft.)', result.adjustedRatePerSqFt],
      ['Locality Benchmark (INR / Sq. Ft.)', result.baseRatePerSqFt],
      ['Benchmark Variance', comparisonSummary],
      [],
      ['Valuation Breakdown Factor', 'Detail', 'Rate Impact (INR/Sq. Ft.)', 'Percentage Effect'],
      ...result.breakdown.map((item) => [
        item.label,
        item.detail,
        item.rateDeltaPerSqFt,
        item.key === 'base' ? 'Base' : `${item.percentEffect.toFixed(2)}%`,
      ]),
    ];

    const csvContent = rows.map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dream-estates-${result.localityName.toLowerCase().replace(/\s+/g, '-')}-${inputs.builtUpArea}sqft.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <section
      aria-labelledby="valuation-output-heading"
      aria-live="polite"
      className="bg-white border border-[#E5E2DC] rounded-[4px] p-6 sm:p-8"
    >
      <div className="pb-6 border-b border-[#E5E2DC]">
        <h2
          id="valuation-output-heading"
          className="font-serif text-[26px] font-medium text-[#1C1B18] tracking-[-0.01em] leading-snug"
        >
          Valuation Output
        </h2>
        <p className="mt-1.5 text-sm text-[#5C5A54]">
          Estimated residential property value based on selected property characteristics.
        </p>
      </div>

      {/* 1. Primary Estimated Value */}
      <div className="py-7 border-b border-[#E5E2DC]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C5A54]">
          <span>{result.localityName}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{formatArea(inputs.builtUpArea)} Sq. Ft.</span>
          <span aria-hidden="true">·</span>
          <span>{bhkDisplay}</span>
          <span aria-hidden="true">·</span>
          <span>{bathDisplay}</span>
          <span aria-hidden="true">·</span>
          <span>{ageDisplay}</span>
        </div>

        <div
          key={calculationPulse}
          className="mt-3 font-serif text-[44px] sm:text-[52px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1B18] tabular-nums"
        >
          {formatIndianCurrency(result.estimatedPrice)}
        </div>

        {/* 2. Estimated Price Range */}
        <div className="mt-4 pt-4 border-t border-[#E5E2DC]/60">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-[#5C5A54]">Estimated Range (±6%)</span>
            <span className="font-mono text-sm sm:text-[15px] font-medium tabular-nums text-[#1C1B18]">
              {formatIndianCurrency(result.rangeLow)} – {formatIndianCurrency(result.rangeHigh)}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[#5C5A54]">
            Illustrative estimation range, not a statistically validated confidence interval.
          </p>
        </div>
      </div>

      {/* 3. Price Per Square Foot */}
      <div className="py-5 border-b border-[#E5E2DC] flex items-baseline justify-between gap-4">
        <div>
          <span className="block text-sm font-medium text-[#1C1B18]">Price Per Sq. Ft.</span>
          <span className="block text-xs text-[#5C5A54] mt-0.5">
            Estimated property price divided by built-up area
          </span>
        </div>
        <div className="font-mono text-lg sm:text-xl font-medium tabular-nums text-[#1C1B18] whitespace-nowrap">
          {formatRupeesPerSqFt(result.adjustedRatePerSqFt)}{' '}
          <span className="text-xs font-normal text-[#5C5A54]">/ sq. ft.</span>
        </div>
      </div>

      {/* 4. Locality Benchmark Comparison */}
      <div className="py-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <span className="text-sm font-medium text-[#1C1B18]">
            Locality Benchmark Comparison
          </span>
          <span
            className={`font-mono text-xs font-medium tabular-nums ${
              result.benchmarkDiffPercent >= 0 ? 'text-[#2D5A4C]' : 'text-[#5C5A54]'
            }`}
          >
            {comparisonSummary}
          </span>
        </div>

        <div className="space-y-3.5">
          {/* Estimated property rate bar */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#1C1B18] font-medium">Estimated Property Rate</span>
              <span className="font-mono tabular-nums text-[#1C1B18] font-medium">
                {formatRupeesPerSqFt(result.adjustedRatePerSqFt)} / sq. ft.
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#FAF9F6] border border-[#E5E2DC] rounded-[2px] overflow-hidden">
              <div
                className="h-full bg-[#2D5A4C] transition-all duration-200"
                style={{ width: `${estimatedBarWidth}%` }}
              />
            </div>
          </div>

          {/* Locality median benchmark bar */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#5C5A54]">{result.localityName} Median Benchmark</span>
              <span className="font-mono tabular-nums text-[#5C5A54]">
                {formatRupeesPerSqFt(result.baseRatePerSqFt)} / sq. ft.
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#FAF9F6] border border-[#E5E2DC] rounded-[2px] overflow-hidden">
              <div
                className="h-full bg-[#C8C2B8] transition-all duration-200"
                style={{ width: `${medianBarWidth}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Valuation Breakdown */}
      <ValuationBreakdown
        items={result.breakdown}
        adjustedRatePerSqFt={result.adjustedRatePerSqFt}
      />

      {/* Utility Actions: Save Scenario, Copy Brief, Export CSV */}
      <div className="mt-6 pt-5 border-t border-[#E5E2DC] flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onSaveScenario}
          disabled={isScenarioSaved || !canSaveMoreScenarios}
          className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-[4px] border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 ${
            isScenarioSaved
              ? 'bg-[#F2F6F4] border-[#2D5A4C]/30 text-[#2D5A4C] cursor-default'
              : !canSaveMoreScenarios
              ? 'bg-[#FAF9F6] border-[#E5E2DC] text-[#5C5A54]/60 cursor-not-allowed'
              : 'bg-white border-[#E5E2DC] text-[#1C1B18] hover:border-[#2D5A4C] hover:text-[#2D5A4C] cursor-pointer'
          }`}
        >
          {isScenarioSaved ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Saved to Compare</span>
            </>
          ) : (
            <>
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{canSaveMoreScenarios ? 'Save to Compare' : 'Compare Full (4/4)'}</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-[#5C5A54] hover:text-[#1C1B18] bg-[#FAF9F6] hover:bg-[#F2F0EB] border border-[#E5E2DC] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#2D5A4C]" aria-hidden="true" />
                <span className="text-[#2D5A4C]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Brief</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-[#5C5A54] hover:text-[#1C1B18] bg-[#FAF9F6] hover:bg-[#F2F0EB] border border-[#E5E2DC] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30"
          >
            {downloaded ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#2D5A4C]" aria-hidden="true" />
                <span className="text-[#2D5A4C]">Exported</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
