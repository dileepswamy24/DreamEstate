import { LOCALITIES } from '../data/marketData';

export const MIN_BUILT_UP_AREA = 400;
export const MAX_BUILT_UP_AREA = 10000;
export const MIN_PROPERTY_AGE = 0;
export const MAX_PROPERTY_AGE = 25;

export type BhkOption = 1 | 2 | 3 | 4;
export type BathroomOption = 1 | 2 | 3 | 4;

export interface PropertyInputs {
  localityId: string;
  builtUpArea: number;
  bhk: BhkOption;
  bathrooms: BathroomOption;
  propertyAge: number;
}

export interface ValuationBreakdownItem {
  key: 'base' | 'area' | 'bhk' | 'bathrooms' | 'age';
  label: string;
  detail: string;
  rateDeltaPerSqFt: number;
  percentEffect: number;
  totalPriceImpact: number;
}

export interface ValuationResult {
  localityName: string;
  localityZone: string;
  baseRatePerSqFt: number;
  adjustedRatePerSqFt: number;
  estimatedPrice: number;
  rangeLow: number;
  rangeHigh: number;
  benchmarkDiffPercent: number;
  breakdown: ValuationBreakdownItem[];
}

/**
 * Non-linear area scaling curve.
 * Smaller residences carry a modest compactness premium per sq. ft.,
 * while larger floorplates experience a gradual scale efficiency discount.
 * Anchored around 1,350 sq. ft. and bounded between -8.0% and +5.5%.
 */
function computeAreaAdjustmentPct(area: number): number {
  const referenceArea = 1350;
  const raw = -0.042 * Math.log(area / referenceArea);
  return Math.max(-0.08, Math.min(0.055, raw));
}

/**
 * Configuration adjustment reflecting bedroom tier liquidity and
 * spatial proportionality (sq. ft. per bedroom), inspired by tree-based
 * feature interactions between BHK count and built-up area.
 */
function computeBhkAdjustmentPct(bhk: BhkOption, area: number): { pct: number; note: string } {
  const areaPerBhk = area / bhk;

  const baseWeights: Record<BhkOption, number> = {
    1: -0.02,
    2: 0.015,
    3: 0.042,
    4: 0.068,
  };

  let pct = baseWeights[bhk];
  let note = bhk === 4 ? '4+ BHK luxury tier' : `${bhk} BHK segment`;

  if (bhk >= 3 && areaPerBhk < 450) {
    pct -= 0.022;
    note += ' (compact room ratio)';
  } else if (bhk === 1 && area > 1150) {
    pct -= 0.018;
    note += ' (oversized single-bed layout)';
  } else if (bhk >= 3 && areaPerBhk >= 620) {
    pct += 0.012;
    note += ' (spacious proportion)';
  }

  return { pct, note };
}

/**
 * Bathroom-to-BHK ratio adjustment.
 * Penalizes under-provisioned layouts (ratio < 1) and applies a diminishing
 * premium when en-suite or guest powder room capacity exceeds bedroom count.
 */
function computeBathroomAdjustmentPct(
  bathrooms: BathroomOption,
  bhk: BhkOption
): { pct: number; note: string } {
  const ratio = bathrooms / bhk;

  if (ratio < 0.7) {
    return { pct: -0.05, note: 'Under-provisioned bath-to-BHK ratio' };
  }
  if (ratio < 0.95) {
    return { pct: -0.018, note: 'Below 1:1 bath-to-BHK parity' };
  }
  if (ratio <= 1.05) {
    return { pct: 0.01, note: 'Standard 1:1 bath-to-BHK parity' };
  }
  if (ratio <= 1.5) {
    return { pct: 0.032, note: 'Includes extra / powder room utility' };
  }
  return { pct: 0.042, note: 'High bath ratio (capped premium)' };
}

/**
 * Piecewise non-linear annual depreciation based on building age.
 * Depreciation is steepest in years 1–8 (-0.95%/yr), moderates in years 9–18 (-0.72%/yr),
 * and tapers in years 19–25 (-0.45%/yr) as land value dominates older stock.
 */
function computeAgeDepreciationPct(ageYears: number): number {
  const clampedAge = Math.max(MIN_PROPERTY_AGE, Math.min(MAX_PROPERTY_AGE, ageYears));
  if (clampedAge === 0) return 0;

  const tier1Years = Math.min(clampedAge, 8);
  const tier2Years = Math.max(0, Math.min(clampedAge - 8, 10));
  const tier3Years = Math.max(0, clampedAge - 18);

  const totalDepreciation =
    tier1Years * 0.0095 + tier2Years * 0.0072 + tier3Years * 0.0045;

  return -Math.min(0.2, totalDepreciation);
}

/**
 * Deterministic, Random Forest-inspired residential property pricing engine.
 * Computes an adjusted per-square-foot rate from locality benchmark, built-up area
 * scaling, BHK configuration, bathroom-to-BHK ratio, and property age depreciation.
 *
 * Note: This is a deterministic, model-inspired estimation function for academic
 * demonstration rather than live inference from a trained Random Forest artifact.
 */
export function calculatePropertyValuation(inputs: PropertyInputs): ValuationResult {
  const locality =
    LOCALITIES.find((item) => item.id === inputs.localityId) ?? LOCALITIES[0];

  const area = Math.max(
    MIN_BUILT_UP_AREA,
    Math.min(MAX_BUILT_UP_AREA, Math.round(inputs.builtUpArea))
  );
  const age = Math.max(
    MIN_PROPERTY_AGE,
    Math.min(MAX_PROPERTY_AGE, Math.round(inputs.propertyAge))
  );

  const baseRate = locality.baseRatePerSqFt;

  // Individual feature percentage contributions
  const rawAreaPct = computeAreaAdjustmentPct(area);
  const bhkResult = computeBhkAdjustmentPct(inputs.bhk, area);
  const bathResult = computeBathroomAdjustmentPct(inputs.bathrooms, inputs.bhk);
  const rawAgePct = computeAgeDepreciationPct(age);

  const rawNetPct = rawAreaPct + bhkResult.pct + bathResult.pct + rawAgePct;

  // Enforce guardrails so extreme combinations cannot generate unrealistic rates
  const MIN_NET_ADJ = -0.28;
  const MAX_NET_ADJ = 0.22;
  const clampedNetPct = Math.max(MIN_NET_ADJ, Math.min(MAX_NET_ADJ, rawNetPct));

  // If guardrails were triggered, scale individual components proportionally so
  // the itemized breakdown remains arithmetically reconciled with the final rate.
  const scaleFactor =
    rawNetPct !== 0 && clampedNetPct !== rawNetPct ? clampedNetPct / rawNetPct : 1;

  const areaPct = rawAreaPct * scaleFactor;
  const bhkPct = bhkResult.pct * scaleFactor;
  const bathPct = bathResult.pct * scaleFactor;
  const agePct = rawAgePct * scaleFactor;

  const areaDelta = Math.round(baseRate * areaPct);
  const bhkDelta = Math.round(baseRate * bhkPct);
  const bathDelta = Math.round(baseRate * bathPct);
  const ageDelta = Math.round(baseRate * agePct);

  const adjustedRatePerSqFt = baseRate + areaDelta + bhkDelta + bathDelta + ageDelta;
  const estimatedPrice = adjustedRatePerSqFt * area;

  // Illustrative ±6% estimation range
  const rangeLow = estimatedPrice * 0.94;
  const rangeHigh = estimatedPrice * 1.06;

  const benchmarkDiffPercent = ((adjustedRatePerSqFt - baseRate) / baseRate) * 100;

  const breakdown: ValuationBreakdownItem[] = [
    {
      key: 'base',
      label: 'Locality Base Rate',
      detail: `${locality.name} illustrative benchmark`,
      rateDeltaPerSqFt: baseRate,
      percentEffect: 0,
      totalPriceImpact: baseRate * area,
    },
    {
      key: 'area',
      label: 'Built-up Area Adjustment',
      detail:
        area < 1200
          ? 'Compact floorplate unit-rate premium'
          : area > 1600
          ? 'Large floorplate scale efficiency'
          : 'Near-median floorplate size',
      rateDeltaPerSqFt: areaDelta,
      percentEffect: areaPct * 100,
      totalPriceImpact: areaDelta * area,
    },
    {
      key: 'bhk',
      label: 'BHK Configuration',
      detail: bhkResult.note,
      rateDeltaPerSqFt: bhkDelta,
      percentEffect: bhkPct * 100,
      totalPriceImpact: bhkDelta * area,
    },
    {
      key: 'bathrooms',
      label: 'Bathroom Configuration',
      detail: bathResult.note,
      rateDeltaPerSqFt: bathDelta,
      percentEffect: bathPct * 100,
      totalPriceImpact: bathDelta * area,
    },
    {
      key: 'age',
      label: 'Property Age Depreciation',
      detail: age === 0 ? 'New construction (0 years)' : `${age} ${age === 1 ? 'year' : 'years'} structural age`,
      rateDeltaPerSqFt: ageDelta,
      percentEffect: agePct * 100,
      totalPriceImpact: ageDelta * area,
    },
  ];

  return {
    localityName: locality.name,
    localityZone: locality.zone,
    baseRatePerSqFt: baseRate,
    adjustedRatePerSqFt,
    estimatedPrice,
    rangeLow,
    rangeHigh,
    benchmarkDiffPercent,
    breakdown,
  };
}
