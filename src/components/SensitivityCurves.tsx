import { useMemo } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { calculatePropertyValuation } from '../engine/pricingEngine';
import { formatRupeesPerSqFt } from '../utils/formatters';

interface CurvePoint {
  x: number;
  rate: number;
  pctDelta: number;
}

interface CurveTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: CurvePoint }>;
  xUnit: string;
}

function SensitivityTooltip({ active, payload, xUnit }: CurveTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const pt = payload[0].payload;
  const sign = pt.pctDelta > 0 ? '+' : '';

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-[4px] px-3 py-2 shadow-sm text-xs font-mono tabular-nums">
      <div className="text-[#1C1B18] font-medium">
        {pt.x.toLocaleString('en-IN')} {xUnit}
      </div>
      <div className="text-[#2D5A4C] mt-1">
        {formatRupeesPerSqFt(pt.rate)} / sq. ft.
      </div>
      <div className="text-[#5C5A54] mt-0.5">
        {sign}
        {pt.pctDelta.toFixed(1)}% vs. base rate
      </div>
    </div>
  );
}

export function SensitivityCurves() {
  // Reference locality: Whitefield (₹7,500 / sq. ft.), 2 BHK, 2 Bath
  const baseRate = 7500;

  const ageCurve = useMemo<CurvePoint[]>(() => {
    const ages = [0, 2, 4, 6, 8, 10, 12, 15, 18, 20, 22, 25];
    return ages.map((age) => {
      const res = calculatePropertyValuation({
        localityId: 'whitefield',
        builtUpArea: 1200,
        bhk: 2,
        bathrooms: 2,
        propertyAge: age,
      });
      return {
        x: age,
        rate: res.adjustedRatePerSqFt,
        pctDelta: res.benchmarkDiffPercent,
      };
    });
  }, []);

  const areaCurve = useMemo<CurvePoint[]>(() => {
    const areas = [400, 650, 850, 1200, 1650, 2400, 3500, 5000, 7500, 10000];
    return areas.map((area) => {
      const res = calculatePropertyValuation({
        localityId: 'whitefield',
        builtUpArea: area,
        bhk: 2,
        bathrooms: 2,
        propertyAge: 5,
      });
      return {
        x: area,
        rate: res.adjustedRatePerSqFt,
        pctDelta: res.benchmarkDiffPercent,
      };
    });
  }, []);

  return (
    <section
      aria-labelledby="sensitivity-curves-heading"
      className="py-8 border-b border-[#E5E2DC]"
    >
      <h2
        id="sensitivity-curves-heading"
        className="font-serif text-2xl font-medium text-[#1C1B18] leading-snug"
      >
        3. Pricing Engine Non-Linear Response Curves
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-[#5C5A54] max-w-[68ch]">
        To illustrate how the deterministic estimation engine behaves across continuous inputs,
        the figures below trace adjusted unit rates for a reference 2 BHK, 2 Bath Whitefield
        residence (₹7,500 / sq. ft. base rate) while holding all other features constant.
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Age Depreciation Curve */}
        <div className="border border-[#E5E2DC] rounded-[4px] p-4 bg-[#FAF9F6]/50">
          <div className="text-xs font-medium text-[#1C1B18]">
            Age Depreciation Schedule (0–25 Years)
          </div>
          <div className="text-[11px] text-[#5C5A54] mt-0.5">
            Piecewise tapering depreciation at 1,200 sq. ft.
          </div>
          <div className="mt-4 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ageCurve} margin={{ top: 8, right: 12, left: 0, bottom: 16 }}>
                <CartesianGrid stroke="#E5E2DC" strokeDasharray="3 3" />
                <XAxis
                  dataKey="x"
                  tick={{
                    fill: '#5C5A54',
                    fontSize: 10,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  axisLine={{ stroke: '#E5E2DC' }}
                  tickLine={{ stroke: '#E5E2DC' }}
                  label={{
                    value: 'Property Age (Years)',
                    position: 'insideBottom',
                    offset: -10,
                    style: { fill: '#5C5A54', fontSize: 10 },
                  }}
                />
                <YAxis
                  domain={[6000, 8000]}
                  ticks={[6000, 6500, 7000, 7500, 8000]}
                  tickFormatter={(v: number) => `₹${(v / 1000).toFixed(1)}k`}
                  width={50}
                  tick={{
                    fill: '#5C5A54',
                    fontSize: 10,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  axisLine={{ stroke: '#E5E2DC' }}
                  tickLine={{ stroke: '#E5E2DC' }}
                />
                <ReferenceLine
                  y={baseRate}
                  stroke="#C8C2B8"
                  strokeDasharray="4 4"
                />
                <Tooltip content={<SensitivityTooltip xUnit="yrs" />} />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#2D5A4C"
                  strokeWidth={2}
                  dot={{ r: 2.5, fill: '#2D5A4C', strokeWidth: 0 }}
                  activeDot={{ r: 4, fill: '#2D5A4C' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Built-up Area Scaling Curve */}
        <div className="border border-[#E5E2DC] rounded-[4px] p-4 bg-[#FAF9F6]/50">
          <div className="text-xs font-medium text-[#1C1B18]">
            Area Unit-Rate Scaling (400–10,000 Sq. Ft.)
          </div>
          <div className="text-[11px] text-[#5C5A54] mt-0.5">
            Logarithmic compactness premium &amp; scale discount at 5 yrs age
          </div>
          <div className="mt-4 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={areaCurve} margin={{ top: 8, right: 12, left: 0, bottom: 16 }}>
                <CartesianGrid stroke="#E5E2DC" strokeDasharray="3 3" />
                <XAxis
                  dataKey="x"
                  tickFormatter={(v: number) =>
                    v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : String(v)
                  }
                  tick={{
                    fill: '#5C5A54',
                    fontSize: 10,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  axisLine={{ stroke: '#E5E2DC' }}
                  tickLine={{ stroke: '#E5E2DC' }}
                  label={{
                    value: 'Built-up Area (Sq. Ft.)',
                    position: 'insideBottom',
                    offset: -10,
                    style: { fill: '#5C5A54', fontSize: 10 },
                  }}
                />
                <YAxis
                  domain={[6500, 8000]}
                  ticks={[6500, 7000, 7500, 8000]}
                  tickFormatter={(v: number) => `₹${(v / 1000).toFixed(1)}k`}
                  width={50}
                  tick={{
                    fill: '#5C5A54',
                    fontSize: 10,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  axisLine={{ stroke: '#E5E2DC' }}
                  tickLine={{ stroke: '#E5E2DC' }}
                />
                <ReferenceLine
                  y={baseRate}
                  stroke="#C8C2B8"
                  strokeDasharray="4 4"
                />
                <Tooltip content={<SensitivityTooltip xUnit="sq. ft." />} />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#2D5A4C"
                  strokeWidth={2}
                  dot={{ r: 2.5, fill: '#2D5A4C', strokeWidth: 0 }}
                  activeDot={{ r: 4, fill: '#2D5A4C' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
