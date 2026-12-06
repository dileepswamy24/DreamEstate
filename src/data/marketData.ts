export interface LocalityBenchmark {
  id: string;
  name: string;
  baseRatePerSqFt: number;
  zone: string;
}

export interface FeatureImportanceItem {
  feature: string;
  contribution: number;
  note: string;
}

export interface AlgorithmEvaluationRow {
  algorithm: string;
  r2Score: string;
  mae: string;
  rmse: string;
  selected?: boolean;
}

export interface SummaryKpi {
  label: string;
  value: string;
  caption: string;
}

/**
 * Illustrative benchmark base rates per sq. ft. for ten Bengaluru residential localities.
 * These are sample academic reference benchmarks, not verified live transaction prices.
 */
export const LOCALITIES: LocalityBenchmark[] = [
  { id: 'indiranagar', name: 'Indiranagar', baseRatePerSqFt: 11500, zone: 'East-Central' },
  { id: 'koramangala', name: 'Koramangala', baseRatePerSqFt: 11000, zone: 'South-East' },
  { id: 'jayanagar', name: 'Jayanagar', baseRatePerSqFt: 9500, zone: 'South' },
  { id: 'hsr-layout', name: 'HSR Layout', baseRatePerSqFt: 9000, zone: 'South-East' },
  { id: 'whitefield', name: 'Whitefield', baseRatePerSqFt: 7500, zone: 'East' },
  { id: 'hebbal', name: 'Hebbal', baseRatePerSqFt: 8500, zone: 'North' },
  { id: 'sarjapur-road', name: 'Sarjapur Road', baseRatePerSqFt: 7000, zone: 'South-East' },
  { id: 'marathahalli', name: 'Marathahalli', baseRatePerSqFt: 7200, zone: 'East' },
  { id: 'yelahanka', name: 'Yelahanka', baseRatePerSqFt: 6500, zone: 'North' },
  { id: 'electronic-city', name: 'Electronic City', baseRatePerSqFt: 5500, zone: 'South' },
];

export const LOCALITIES_SORTED_BY_RATE: LocalityBenchmark[] = [...LOCALITIES].sort(
  (a, b) => b.baseRatePerSqFt - a.baseRatePerSqFt
);

export const QUICK_SELECT_AREAS: number[] = [850, 1200, 1650, 2400];

export const SUMMARY_STATISTICS: SummaryKpi[] = [
  {
    label: 'Dataset Size',
    value: '13,320 Records',
    caption: 'Cleaned Bengaluru residential listings',
  },
  {
    label: 'Median Price',
    value: '₹72.0 Lakhs',
    caption: 'Reference historical midpoint',
  },
  {
    label: 'Median Area',
    value: '1,250 Sq. Ft.',
    caption: 'Typical built-up floor area',
  },
  {
    label: 'Model R² Score',
    value: '0.86',
    caption: 'Random Forest reference fit',
  },
];

/**
 * Illustrative feature importance weights for the reference Random Forest model.
 */
export const FEATURE_IMPORTANCE_DATA: FeatureImportanceItem[] = [
  {
    feature: 'Locality',
    contribution: 48,
    note: 'Primary determinant capturing micro-market demand, transit access, and neighborhood maturity.',
  },
  {
    feature: 'Total Sq. Ft.',
    contribution: 34,
    note: 'Direct scale driver with diminishing marginal rate per square foot on larger residences.',
  },
  {
    feature: 'Bathrooms',
    contribution: 9,
    note: 'Proxy for floor-plan utility and finish grade, especially relative to bedroom count.',
  },
  {
    feature: 'BHK Count',
    contribution: 5,
    note: 'Captures household segment liquidity and spatial partitioning efficiency.',
  },
  {
    feature: 'Property Age',
    contribution: 4,
    note: 'Accounts for structural wear and shifting buyer preference toward newer stock.',
  },
];

/**
 * Illustrative academic benchmark comparison across regression algorithms.
 */
export const ALGORITHM_COMPARISON_DATA: AlgorithmEvaluationRow[] = [
  {
    algorithm: 'Linear Regression (Baseline)',
    r2Score: '0.79',
    mae: '₹14.2 Lakhs',
    rmse: '₹19.8 Lakhs',
  },
  {
    algorithm: 'Decision Tree Regressor',
    r2Score: '0.82',
    mae: '₹11.8 Lakhs',
    rmse: '₹16.4 Lakhs',
  },
  {
    algorithm: 'Random Forest Regressor (Selected)',
    r2Score: '0.86',
    mae: '₹9.4 Lakhs',
    rmse: '₹13.1 Lakhs',
    selected: true,
  },
];

export interface ScatterPropertyPoint {
  id: string;
  area: number;
  priceLakhs: number;
  bhkGroup: '1 BHK' | '2 BHK' | '3+ BHK';
  bhkLabel: string;
  locality: string;
  ratePerSqFt: number;
}

/**
 * Curated, deterministic sample Bengaluru residential records showing realistic
 * area-to-price relationships across 1 BHK, 2 BHK, and 3+ BHK segments.
 */
export const AREA_PRICE_SCATTER_DATA: {
  oneBhk: ScatterPropertyPoint[];
  twoBhk: ScatterPropertyPoint[];
  threePlusBhk: ScatterPropertyPoint[];
} = {
  oneBhk: [
    { id: '1b-1', area: 480, priceLakhs: 28.5, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Electronic City', ratePerSqFt: 5938 },
    { id: '1b-2', area: 540, priceLakhs: 34.2, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Yelahanka', ratePerSqFt: 6333 },
    { id: '1b-3', area: 580, priceLakhs: 40.8, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Sarjapur Road', ratePerSqFt: 7034 },
    { id: '1b-4', area: 615, priceLakhs: 44.5, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Marathahalli', ratePerSqFt: 7236 },
    { id: '1b-5', area: 650, priceLakhs: 49.2, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Whitefield', ratePerSqFt: 7569 },
    { id: '1b-6', area: 690, priceLakhs: 57.6, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Hebbal', ratePerSqFt: 8348 },
    { id: '1b-7', area: 720, priceLakhs: 64.5, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'HSR Layout', ratePerSqFt: 8958 },
    { id: '1b-8', area: 760, priceLakhs: 43.8, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Electronic City', ratePerSqFt: 5763 },
    { id: '1b-9', area: 790, priceLakhs: 74.2, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Jayanagar', ratePerSqFt: 9392 },
    { id: '1b-10', area: 830, priceLakhs: 91.5, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Koramangala', ratePerSqFt: 11024 },
    { id: '1b-11', area: 860, priceLakhs: 61.2, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Marathahalli', ratePerSqFt: 7116 },
    { id: '1b-12', area: 910, priceLakhs: 102.4, bhkGroup: '1 BHK', bhkLabel: '1 BHK', locality: 'Indiranagar', ratePerSqFt: 11253 },
  ],
  twoBhk: [
    { id: '2b-1', area: 920, priceLakhs: 51.8, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Electronic City', ratePerSqFt: 5630 },
    { id: '2b-2', area: 980, priceLakhs: 64.5, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Yelahanka', ratePerSqFt: 6582 },
    { id: '2b-3', area: 1040, priceLakhs: 74.8, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Sarjapur Road', ratePerSqFt: 7192 },
    { id: '2b-4', area: 1090, priceLakhs: 78.6, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Marathahalli', ratePerSqFt: 7211 },
    { id: '2b-5', area: 1140, priceLakhs: 86.2, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Whitefield', ratePerSqFt: 7561 },
    { id: '2b-6', area: 1185, priceLakhs: 99.4, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Hebbal', ratePerSqFt: 8388 },
    { id: '2b-7', area: 1220, priceLakhs: 109.8, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'HSR Layout', ratePerSqFt: 9000 },
    { id: '2b-8', area: 1260, priceLakhs: 71.5, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Electronic City', ratePerSqFt: 5675 },
    { id: '2b-9', area: 1295, priceLakhs: 121.4, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Jayanagar', ratePerSqFt: 9375 },
    { id: '2b-10', area: 1340, priceLakhs: 95.8, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Sarjapur Road', ratePerSqFt: 7149 },
    { id: '2b-11', area: 1380, priceLakhs: 149.2, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Koramangala', ratePerSqFt: 10812 },
    { id: '2b-12', area: 1425, priceLakhs: 107.6, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Whitefield', ratePerSqFt: 7551 },
    { id: '2b-13', area: 1480, priceLakhs: 166.5, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Indiranagar', ratePerSqFt: 11250 },
    { id: '2b-14', area: 1540, priceLakhs: 132.4, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Hebbal', ratePerSqFt: 8597 },
    { id: '2b-15', area: 1610, priceLakhs: 104.2, bhkGroup: '2 BHK', bhkLabel: '2 BHK', locality: 'Yelahanka', ratePerSqFt: 6472 },
  ],
  threePlusBhk: [
    { id: '3b-1', area: 1490, priceLakhs: 86.4, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Electronic City', ratePerSqFt: 5799 },
    { id: '3b-2', area: 1580, priceLakhs: 106.5, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Yelahanka', ratePerSqFt: 6741 },
    { id: '3b-3', area: 1660, priceLakhs: 118.8, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Sarjapur Road', ratePerSqFt: 7157 },
    { id: '3b-4', area: 1740, priceLakhs: 129.6, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Marathahalli', ratePerSqFt: 7448 },
    { id: '3b-5', area: 1820, priceLakhs: 141.5, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Whitefield', ratePerSqFt: 7775 },
    { id: '3b-6', area: 1910, priceLakhs: 166.2, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Hebbal', ratePerSqFt: 8702 },
    { id: '3b-7', area: 2020, priceLakhs: 185.4, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'HSR Layout', ratePerSqFt: 9178 },
    { id: '3b-8', area: 2140, priceLakhs: 205.8, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Jayanagar', ratePerSqFt: 9617 },
    { id: '3b-9', area: 2260, priceLakhs: 168.5, bhkGroup: '3+ BHK', bhkLabel: '3 BHK', locality: 'Whitefield', ratePerSqFt: 7456 },
    { id: '3b-10', area: 2380, priceLakhs: 264.2, bhkGroup: '3+ BHK', bhkLabel: '4+ BHK', locality: 'Koramangala', ratePerSqFt: 11101 },
    { id: '3b-11', area: 2520, priceLakhs: 228.6, bhkGroup: '3+ BHK', bhkLabel: '4+ BHK', locality: 'HSR Layout', ratePerSqFt: 9071 },
    { id: '3b-12', area: 2680, priceLakhs: 312.5, bhkGroup: '3+ BHK', bhkLabel: '4+ BHK', locality: 'Indiranagar', ratePerSqFt: 11660 },
    { id: '3b-13', area: 2850, priceLakhs: 202.4, bhkGroup: '3+ BHK', bhkLabel: '4+ BHK', locality: 'Sarjapur Road', ratePerSqFt: 7102 },
    { id: '3b-14', area: 3040, priceLakhs: 291.8, bhkGroup: '3+ BHK', bhkLabel: '4+ BHK', locality: 'Jayanagar', ratePerSqFt: 9599 },
    { id: '3b-15', area: 3260, priceLakhs: 368.4, bhkGroup: '3+ BHK', bhkLabel: '4+ BHK', locality: 'Koramangala', ratePerSqFt: 11301 },
    { id: '3b-16', area: 3520, priceLakhs: 404.8, bhkGroup: '3+ BHK', bhkLabel: '4+ BHK', locality: 'Indiranagar', ratePerSqFt: 11500 },
  ],
};
