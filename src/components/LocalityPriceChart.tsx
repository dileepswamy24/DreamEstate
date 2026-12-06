import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LOCALITIES_SORTED_BY_RATE, LocalityBenchmark } from '../data/marketData';
import { formatRupeesPerSqFt } from '../utils/formatters';

interface LocalityPriceChartProps {
  selectedLocalityId: string;
  onSelectLocality: (localityId: string) => void;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: LocalityBenchmark }>;
}

function LocalityTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-[4px] px-3.5 py-2.5 shadow-sm text-xs">
      <div className="font-medium text-[#1C1B18]">{item.name}</div>
      <div className="text-[#5C5A54] mt-0.5">{item.zone} Bengaluru</div>
      <div className="mt-1.5 font-mono tabular-nums font-medium text-[#2D5A4C]">
        {formatRupeesPerSqFt(item.baseRatePerSqFt)} / sq. ft.
      </div>
      <div className="mt-1 text-[11px] text-[#5C5A54]">Click bar to select locality</div>
    </div>
  );
}

export function LocalityPriceChart({
  selectedLocalityId,
  onSelectLocality,
}: LocalityPriceChartProps) {
  const selectedLocality = LOCALITIES_SORTED_BY_RATE.find(
    (loc) => loc.id === selectedLocalityId
  );

  return (
    <article className="bg-white border border-[#E5E2DC] rounded-[4px] p-6 flex flex-col">
      <div className="pb-4 border-b border-[#E5E2DC]">
        <h2 className="font-serif text-xl font-medium text-[#1C1B18] leading-snug">
          Median Price per Sq. Ft. by Locality
        </h2>
        <p className="mt-1 text-xs text-[#5C5A54]">
          Illustrative benchmark unit rates across ten Bengaluru residential micro-markets, sorted
          highest to lowest. Click any bar to sync with the calculator.
        </p>
        {selectedLocality && (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#5C5A54]">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block w-2.5 h-2.5 bg-[#2D5A4C] rounded-[1px]"
              />
              <span>Selected in Calculator ({selectedLocality.name})</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block w-2.5 h-2.5 bg-[#C8C2B8] rounded-[1px]"
              />
              <span>Other Localities</span>
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 w-full h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={LOCALITIES_SORTED_BY_RATE}
            layout="vertical"
            margin={{ top: 4, right: 64, left: 4, bottom: 4 }}
            barCategoryGap="24%"
          >
            <CartesianGrid
              stroke="#E5E2DC"
              strokeDasharray="3 3"
              horizontal={false}
            />
            <XAxis
              type="number"
              domain={[0, 13000]}
              ticks={[0, 3000, 6000, 9000, 12000]}
              tickFormatter={(value: number) => `₹${(value / 1000).toFixed(0)}k`}
              tick={{
                fill: '#5C5A54',
                fontSize: 11,
                fontFamily: 'JetBrains Mono, monospace',
              }}
              axisLine={{ stroke: '#E5E2DC' }}
              tickLine={{ stroke: '#E5E2DC' }}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={106}
              tick={{
                fill: '#1C1B18',
                fontSize: 12,
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
              axisLine={{ stroke: '#E5E2DC' }}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: '#FAF9F6' }}
              content={<LocalityTooltip />}
            />
            <Bar
              dataKey="baseRatePerSqFt"
              radius={[0, 2, 2, 0]}
              maxBarSize={20}
              className="cursor-pointer"
              onClick={(barData) => {
                const payload = barData?.payload as LocalityBenchmark | undefined;
                if (payload?.id) {
                  onSelectLocality(payload.id);
                }
              }}
            >
              {LOCALITIES_SORTED_BY_RATE.map((entry) => (
                <Cell
                  key={entry.id}
                  fill={entry.id === selectedLocalityId ? '#2D5A4C' : '#C8C2B8'}
                  className="cursor-pointer"
                />
              ))}
              <LabelList
                dataKey="baseRatePerSqFt"
                position="right"
                formatter={(value: unknown) =>
                  typeof value === 'number' ? formatRupeesPerSqFt(value) : ''
                }
                style={{
                  fill: '#5C5A54',
                  fontSize: 11,
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
