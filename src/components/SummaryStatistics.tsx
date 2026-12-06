import { SUMMARY_STATISTICS } from '../data/marketData';

export function SummaryStatistics() {
  return (
    <section aria-label="Reference dataset summary statistics">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY_STATISTICS.map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-[#E5E2DC] rounded-[4px] p-5"
          >
            <div className="text-xs font-medium text-[#5C5A54]">{stat.label}</div>
            <div className="mt-2 font-mono text-xl sm:text-2xl font-medium tabular-nums text-[#1C1B18] tracking-tight">
              {stat.value}
            </div>
            <div className="mt-1.5 text-[11px] text-[#5C5A54] leading-snug">
              {stat.caption}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
