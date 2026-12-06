import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { AREA_PRICE_SCATTER_DATA, ScatterPropertyPoint } from '../data/marketData';
import {
  calculatePropertyValuation,
  PropertyInputs,
} from '../engine/pricingEngine';
import {
  formatArea,
  formatLakhsToIndianCurrency,
  formatRupeesPerSqFt,
} from '../utils/formatters';

type BhkFilter = 'all' | '1 BHK' | '2 BHK' | '3+ BHK';

interface AreaPriceScatterChartProps {
  currentInputs: PropertyInputs;
}

interface OverlayPoint extends ScatterPropertyPoint {
  isCurrentEstimate?: boolean;
}

interface ScatterTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: OverlayPoint }>;
}

const FILTER_OPTIONS: { id: BhkFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: '1 BHK', label: '1 BHK' },
  { id: '2 BHK', label: '2 BHK' },
  { id: '3+ BHK', label: '3+ BHK' },
];

function AreaPriceTooltip({ active, payload }: ScatterTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0].payload;

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-[4px] px-3.5 py-2.5 shadow-sm text-xs">
      <div className="font-medium text-[#1C1B18]">
        {point.isCurrentEstimate ? `Your Estimate · ${point.locality}` : point.locality}
      </div>
      <div className="text-[#5C5A54] mt-0.5">{point.bhkLabel} Configuration</div>
      <div className="mt-2 pt-2 border-t border-[#E5E2DC] space-y-1 font-mono tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="font-sans text-[#5C5A54]">Built-up Area</span>
          <span className="text-[#1C1B18]">{formatArea(point.area)} Sq. Ft.</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-sans text-[#5C5A54]">
            {point.isCurrentEstimate ? 'Estimated Price' : 'Sample Price'}
          </span>
          <span className="text-[#2D5A4C] font-medium">
            {formatLakhsToIndianCurrency(point.priceLakhs)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-sans text-[#5C5A54]">Unit Rate</span>
          <span className="text-[#5C5A54]">
            {formatRupeesPerSqFt(point.ratePerSqFt)}/sq. ft.
          </span>
        </div>
      </div>
    </div>
  );
}

export function AreaPriceScatterChart({ currentInputs }: AreaPriceScatterChartProps) {
  const [bhkFilter, setBhkFilter] = useState<BhkFilter>('all');

  const currentPoint = useMemo<OverlayPoint[]>(() => {
    const val = calculatePropertyValuation(currentInputs);
    const bhkGroup: ScatterPropertyPoint['bhkGroup'] =
      currentInputs.bhk === 1
        ? '1 BHK'
        : currentInputs.bhk === 2
        ? '2 BHK'
        : '3+ BHK';
    const bhkLabel = currentInputs.bhk === 4 ? '4+ BHK' : `${currentInputs.bhk} BHK`;

    return [
      {
        id: 'current-estimate',
        area: currentInputs.builtUpArea,
        priceLakhs: Number((val.estimatedPrice / 100_000).toFixed(1)),
        bhkGroup,
        bhkLabel,
        locality: val.localityName,
        ratePerSqFt: val.adjustedRatePerSqFt,
        isCurrentEstimate: true,
      },
    ];
  }, [currentInputs]);

  const isEstimateWithinChartBounds =
    currentPoint[0].area <= 3700 && currentPoint[0].priceLakhs <= 440;

  return (
    <article className="bg-white border border-[#E5E2DC] rounded-[4px] p-6 flex flex-col">
      <div className="pb-4 border-b border-[#E5E2DC]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-[#1C1B18] leading-snug">
              Built-up Area vs Property Price
            </h2>
            <p className="mt-1 text-xs text-[#5C5A54]">
              Sample Bengaluru residential records grouped by bedroom configuration, overlaid with
              your current estimate.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter scatter plot by BHK configuration"
            className="inline-flex border border-[#E5E2DC] rounded-[4px] overflow-hidden divide-x divide-[#E5E2DC] shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = bhkFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBhkFilter(option.id)}
                  className={`px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2D5A4C]/40 ${
                    active
                      ? 'bg-[#2D5A4C] text-white'
                      : 'bg-[#FAF9F6] text-[#5C5A54] hover:text-[#1C1B18]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-[#5C5A54]">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 rounded-full bg-[#C8C2B8] border border-[#8D877D]"
            />
            <span>1 BHK</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 rounded-full bg-[#5C5A54]"
            />
            <span>2 BHK</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 rounded-full bg-[#2D5A4C]"
            />
            <span>3+ BHK</span>
          </span>
          {isEstimateWithinChartBounds && (
            <span className="inline-flex items-center gap-1.5 text-[#1C1B18] font-medium">
              <span
                aria-hidden="true"
                className="inline-block w-2.5 h-2.5 rotate-45 bg-[#FAF9F6] border-2 border-[#2D5A4C]"
              />
              <span>Your Current Estimate</span>
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 w-full h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 18, left: 4, bottom: 26 }}>
            <CartesianGrid stroke="#E5E2DC" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="area"
              name="Total Built-up Area"
              domain={[400, 3700]}
              ticks={[500, 1000, 1500, 2000, 2500, 3000, 3500]}
              tickFormatter={(value: number) => value.toLocaleString('en-IN')}
              tick={{
                fill: '#5C5A54',
                fontSize: 11,
                fontFamily: 'JetBrains Mono, monospace',
              }}
              axisLine={{ stroke: '#E5E2DC' }}
              tickLine={{ stroke: '#E5E2DC' }}
              label={{
                value: 'Total Built-up Area (Sq. Ft.)',
                position: 'insideBottom',
                offset: -16,
                style: {
                  fill: '#5C5A54',
                  fontSize: 11,
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                },
              }}
            />
            <YAxis
              type="number"
              dataKey="priceLakhs"
              name="Property Price"
              domain={[0, 440]}
              ticks={[0, 100, 200, 300, 400]}
              tickFormatter={(value: number) => `₹${value}L`}
              tick={{
                fill: '#5C5A54',
                fontSize: 11,
                fontFamily: 'JetBrains Mono, monospace',
              }}
              axisLine={{ stroke: '#E5E2DC' }}
              tickLine={{ stroke: '#E5E2DC' }}
              width={56}
              label={{
                value: 'Property Price (₹ Lakhs)',
                angle: -90,
                position: 'insideLeft',
                offset: 6,
                style: {
                  fill: '#5C5A54',
                  fontSize: 11,
                  textAnchor: 'middle',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                },
              }}
            />
            <ZAxis range={[44, 44]} />
            <Tooltip
              cursor={{ strokeDasharray: '3 3', stroke: '#C8C2B8' }}
              content={<AreaPriceTooltip />}
            />
            {(bhkFilter === 'all' || bhkFilter === '1 BHK') && (
              <Scatter
                name="1 BHK"
                data={AREA_PRICE_SCATTER_DATA.oneBhk}
                fill="#C8C2B8"
                stroke="#8D877D"
                strokeWidth={1}
              />
            )}
            {(bhkFilter === 'all' || bhkFilter === '2 BHK') && (
              <Scatter
                name="2 BHK"
                data={AREA_PRICE_SCATTER_DATA.twoBhk}
                fill="#5C5A54"
                fillOpacity={0.85}
              />
            )}
            {(bhkFilter === 'all' || bhkFilter === '3+ BHK') && (
              <Scatter
                name="3+ BHK"
                data={AREA_PRICE_SCATTER_DATA.threePlusBhk}
                fill="#2D5A4C"
                fillOpacity={0.9}
              />
            )}
            {isEstimateWithinChartBounds && (
              <Scatter
                name="Your Estimate"
                data={currentPoint}
                shape="diamond"
                fill="#FAF9F6"
                stroke="#2D5A4C"
                strokeWidth={2.25}
              />
            )}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
