import { AlgorithmComparison } from './AlgorithmComparison';
import { SensitivityCurves } from './SensitivityCurves';

const DATA_PREP_ITEMS = [
  {
    title: 'Outlier Removal',
    description:
      'Unrealistic property records are identified and removed by examining built-up area, bedroom count, and price-per-square-foot ratios.',
  },
  {
    title: 'Missing Value Imputation',
    description:
      'Missing numerical values are handled using suitable statistical imputation methods, while categorical values are handled using the most frequent category where appropriate.',
  },
  {
    title: 'Locality Encoding',
    description:
      'Locality names are converted into numerical representations using one-hot encoding so that the model can process categorical location data.',
  },
  {
    title: 'Feature Engineering',
    description:
      'Relevant property characteristics such as locality, total built-up area, BHK configuration, bathroom count, and property age are prepared as model input features.',
  },
];

const EVALUATION_METRICS = [
  {
    name: 'R² Score',
    symbol: 'R²',
    description:
      'Measures how much variation in property prices is explained by the model. Higher values generally indicate a better fit.',
  },
  {
    name: 'Mean Absolute Error (MAE)',
    symbol: 'MAE',
    description:
      'Measures the average absolute difference between predicted and actual property prices.',
  },
  {
    name: 'Root Mean Squared Error (RMSE)',
    symbol: 'RMSE',
    description:
      'Measures prediction error while giving greater weight to larger errors.',
  },
];

export function ModelNotes() {
  return (
    <article className="max-w-[900px] mx-auto bg-white border border-[#E5E2DC] rounded-[4px] px-6 py-8 sm:px-10 sm:py-11">
      <header className="pb-8 border-b border-[#E5E2DC]">
        <div className="text-xs text-[#5C5A54] flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>Methodology Brief</span>
          <span aria-hidden="true">·</span>
          <span>Residential Pricing Regression</span>
          <span aria-hidden="true">·</span>
          <span>Bengaluru Housing Reference</span>
        </div>
        <h1 className="mt-3 font-serif text-[30px] sm:text-[36px] font-medium text-[#1C1B18] tracking-[-0.015em] leading-tight">
          Valuation Model Notes &amp; Technical Methodology
        </h1>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5C5A54] max-w-[66ch]">
          Documentation of the data preparation pipeline, feature representation, comparative
          regression evaluation, and error metrics underlying the Dream Estates valuation framework.
        </p>
      </header>

      {/* Section 1: Data Preparation & Feature Engineering */}
      <section aria-labelledby="data-prep-heading" className="py-8 border-b border-[#E5E2DC]">
        <h2
          id="data-prep-heading"
          className="font-serif text-2xl font-medium text-[#1C1B18] leading-snug"
        >
          1. Data Preparation &amp; Feature Engineering
        </h2>

        <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          {DATA_PREP_ITEMS.map((item) => (
            <div key={item.title}>
              <dt className="text-sm font-semibold text-[#1C1B18]">{item.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#5C5A54]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Section 2: Algorithm Comparison & Evaluation */}
      <AlgorithmComparison />

      {/* Section 3: Pricing Engine Non-Linear Response Curves */}
      <SensitivityCurves />

      {/* Section 4: Evaluation Metrics */}
      <section aria-labelledby="evaluation-metrics-heading" className="pt-8">
        <h2
          id="evaluation-metrics-heading"
          className="font-serif text-2xl font-medium text-[#1C1B18] leading-snug"
        >
          4. Evaluation Metrics
        </h2>

        <dl className="mt-6 divide-y divide-[#E5E2DC]">
          {EVALUATION_METRICS.map((metric) => (
            <div
              key={metric.name}
              className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
            >
              <dt className="sm:col-span-4 text-sm font-medium text-[#1C1B18]">
                {metric.name}
                <span className="ml-2 font-mono text-xs font-normal text-[#5C5A54]">
                  {metric.symbol}
                </span>
              </dt>
              <dd className="sm:col-span-8 text-sm leading-relaxed text-[#5C5A54]">
                {metric.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
