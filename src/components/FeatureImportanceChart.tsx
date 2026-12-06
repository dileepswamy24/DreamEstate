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
import { FEATURE_IMPORTANCE_DATA, FeatureImportanceItem } from '../data/marketData';

interface FeatureTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: FeatureImportanceItem }>;
}

function FeatureTooltip({ active, payload }: FeatureTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-[4px] px-3.5 py-2.5 shadow-sm text-xs max-w-[240px]">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-medium text-[#1C1B18]">{item.feature}</span>
        <span className="font-mono tabular-nums font-medium text-[#2D5A4C]">
          {item.contribution}%
        </span>
      </div>
      <p className="mt-1 text-[#5C5A54] leading-relaxed">{item.note}</p>
    </div>
  );
}

export function FeatureImportanceChart() {
  return (
    <article className="bg-white border border-[#E5E2DC] rounded-[4px] p-6 lg:col-span-2">
      <div className="pb-4 border-b border-[#E5E2DC]">
        <h2 className="font-serif text-xl font-medium text-[#1C1B18] leading-snug">
          Model Feature Importance
        </h2>
        <p className="mt-1 text-xs text-[#5C5A54]">
          Illustrative reference feature contribution weights for the Random Forest Regressor
          specification.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 w-full h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={FEATURE_IMPORTANCE_DATA}
              layout="vertical"
              margin={{ top: 4, right: 44, left: 4, bottom: 4 }}
              barCategoryGap="28%"
            >
              <CartesianGrid
                stroke="#E5E2DC"
                strokeDasharray="3 3"
                horizontal={false}
              />
              <XAxis
                type="number"
                domain={[0, 55]}
                ticks={[0, 10, 20, 30, 40, 50]}
                tickFormatter={(value: number) => `${value}%`}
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
                dataKey="feature"
                width={96}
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
                content={<FeatureTooltip />}
              />
              <Bar dataKey="contribution" radius={[0, 2, 2, 0]} maxBarSize={22}>
                {FEATURE_IMPORTANCE_DATA.map((entry, index) => (
                  <Cell
                    key={entry.feature}
                    fill={index === 0 ? '#2D5A4C' : '#C8C2B8'}
                  />
                ))}
                <LabelList
                  dataKey="contribution"
                  position="right"
                  formatter={(value: unknown) =>
                    typeof value === 'number' ? `${value}%` : ''
                  }
                  style={{
                    fill: '#1C1B18',
                    fontSize: 12,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-[#E5E2DC] lg:pl-7">
          <h3 className="text-xs font-medium text-[#5C5A54] mb-3">
            Relative Factor Interpretation
          </h3>
          <dl className="divide-y divide-[#E5E2DC]/70">
            {FEATURE_IMPORTANCE_DATA.map((item, idx) => (
              <div key={item.feature} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-3">
                  <dt
                    className={`text-xs font-medium ${
                      idx === 0 ? 'text-[#2D5A4C]' : 'text-[#1C1B18]'
                    }`}
                  >
                    {item.feature}
                  </dt>
                  <dd className="font-mono text-xs tabular-nums text-[#5C5A54]">
                    {item.contribution}%
                  </dd>
                </div>
                <p className="mt-0.5 text-xs text-[#5C5A54] leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
