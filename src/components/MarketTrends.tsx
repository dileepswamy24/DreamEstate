import { PropertyInputs } from '../engine/pricingEngine';
import { AreaPriceScatterChart } from './AreaPriceScatterChart';
import { FeatureImportanceChart } from './FeatureImportanceChart';
import { LocalityPriceChart } from './LocalityPriceChart';
import { SummaryStatistics } from './SummaryStatistics';

interface MarketTrendsProps {
  currentInputs: PropertyInputs;
  onSelectLocality: (localityId: string) => void;
}

export function MarketTrends({
  currentInputs,
  onSelectLocality,
}: MarketTrendsProps) {
  return (
    <div className="space-y-8">
      <div className="border-b border-[#E5E2DC] pb-5">
        <h1 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#1C1B18] tracking-[-0.015em] leading-tight">
          Market Trends &amp; Exploratory Analysis
        </h1>
        <p className="mt-1.5 text-sm text-[#5C5A54] max-w-2xl">
          Benchmark pricing across Bengaluru residential localities, floor-area price dispersion,
          and relative feature contributions from the reference housing dataset.
        </p>
      </div>

      <SummaryStatistics />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LocalityPriceChart
          selectedLocalityId={currentInputs.localityId}
          onSelectLocality={onSelectLocality}
        />
        <AreaPriceScatterChart currentInputs={currentInputs} />
        <FeatureImportanceChart />
      </div>

      <p className="text-xs text-[#5C5A54] border-t border-[#E5E2DC] pt-4">
        Market statistics and visualizations use illustrative historical dataset values for
        academic demonstration.
      </p>
    </div>
  );
}
