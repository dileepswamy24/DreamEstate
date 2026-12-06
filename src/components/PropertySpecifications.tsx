import React from 'react';
import { ChevronDown } from 'lucide-react';
import { LOCALITIES, QUICK_SELECT_AREAS } from '../data/marketData';
import {
  BathroomOption,
  BhkOption,
  MAX_BUILT_UP_AREA,
  MAX_PROPERTY_AGE,
  MIN_BUILT_UP_AREA,
  MIN_PROPERTY_AGE,
  PropertyInputs,
} from '../engine/pricingEngine';
import { formatArea, formatRupeesPerSqFt } from '../utils/formatters';

interface PropertySpecificationsProps {
  inputs: PropertyInputs;
  areaInputText: string;
  areaError: string | null;
  onLocalityChange: (localityId: string) => void;
  onAreaTextChange: (value: string) => void;
  onAreaBlur: () => void;
  onQuickSelectArea: (area: number) => void;
  onBhkChange: (bhk: BhkOption) => void;
  onBathroomsChange: (bathrooms: BathroomOption) => void;
  onPropertyAgeChange: (age: number) => void;
  onCalculateSubmit: () => void;
}

const BHK_OPTIONS: { value: BhkOption; label: string }[] = [
  { value: 1, label: '1 BHK' },
  { value: 2, label: '2 BHK' },
  { value: 3, label: '3 BHK' },
  { value: 4, label: '4+ BHK' },
];

const BATHROOM_OPTIONS: { value: BathroomOption; label: string }[] = [
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4+' },
];

export function PropertySpecifications({
  inputs,
  areaInputText,
  areaError,
  onLocalityChange,
  onAreaTextChange,
  onAreaBlur,
  onQuickSelectArea,
  onBhkChange,
  onBathroomsChange,
  onPropertyAgeChange,
  onCalculateSubmit,
}: PropertySpecificationsProps) {
  const ageProgressPct =
    ((inputs.propertyAge - MIN_PROPERTY_AGE) / (MAX_PROPERTY_AGE - MIN_PROPERTY_AGE)) * 100;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCalculateSubmit();
  };

  return (
    <section
      aria-labelledby="property-specifications-heading"
      className="bg-white border border-[#E5E2DC] rounded-[4px] p-6 sm:p-8"
    >
      <div className="pb-6 border-b border-[#E5E2DC]">
        <h1
          id="property-specifications-heading"
          className="font-serif text-[26px] font-medium text-[#1C1B18] tracking-[-0.01em] leading-snug"
        >
          Property Specifications
        </h1>
        <p className="mt-1.5 text-sm text-[#5C5A54]">
          Configure property parameters to generate an instant valuation.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
        {/* 1. Locality / Neighborhood */}
        <div>
          <label
            htmlFor="locality-select"
            className="block text-sm font-medium text-[#1C1B18] mb-2"
          >
            Locality / Neighborhood
          </label>
          <div className="relative">
            <select
              id="locality-select"
              value={inputs.localityId}
              onChange={(e) => onLocalityChange(e.target.value)}
              className="w-full appearance-none bg-white border border-[#E5E2DC] rounded-[4px] pl-3.5 pr-10 py-2.5 text-sm text-[#1C1B18] focus:outline-none focus:border-[#2D5A4C] focus:ring-2 focus:ring-[#2D5A4C]/15 transition-colors cursor-pointer"
            >
              {LOCALITIES.map((locality) => (
                <option key={locality.id} value={locality.id}>
                  {locality.name} ({formatRupeesPerSqFt(locality.baseRatePerSqFt)} / sq. ft.)
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="w-4 h-4 text-[#5C5A54] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
            />
          </div>
          <p className="mt-1.5 text-xs text-[#5C5A54]">
            Bengaluru micro-markets with illustrative sample base rates.
          </p>
        </div>

        {/* 2. Total Built-up Area */}
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label
              htmlFor="built-up-area-input"
              className="block text-sm font-medium text-[#1C1B18]"
            >
              Total Built-up Area
            </label>
            <span className="text-xs font-mono tabular-nums text-[#5C5A54]">
              {formatArea(MIN_BUILT_UP_AREA)} – {formatArea(MAX_BUILT_UP_AREA)} Sq. Ft.
            </span>
          </div>

          <div className="relative">
            <input
              id="built-up-area-input"
              type="number"
              inputMode="numeric"
              min={MIN_BUILT_UP_AREA}
              max={MAX_BUILT_UP_AREA}
              step={10}
              value={areaInputText}
              onChange={(e) => onAreaTextChange(e.target.value)}
              onBlur={onAreaBlur}
              aria-invalid={areaError ? 'true' : 'false'}
              aria-describedby={areaError ? 'built-up-area-error' : undefined}
              className={`w-full bg-white border rounded-[4px] pl-3.5 pr-20 py-2.5 font-mono text-sm tabular-nums text-[#1C1B18] focus:outline-none focus:ring-2 transition-colors ${
                areaError
                  ? 'border-[#9B2C2C] focus:border-[#9B2C2C] focus:ring-[#9B2C2C]/15'
                  : 'border-[#E5E2DC] focus:border-[#2D5A4C] focus:ring-[#2D5A4C]/15'
              }`}
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#5C5A54] pointer-events-none select-none">
              Sq. Ft.
            </span>
          </div>

          {areaError && (
            <p
              id="built-up-area-error"
              role="alert"
              className="mt-1.5 text-xs text-[#9B2C2C]"
            >
              {areaError}
            </p>
          )}

          <div className="mt-2.5 grid grid-cols-4 gap-2" role="group" aria-label="Quick select built-up area">
            {QUICK_SELECT_AREAS.map((preset) => {
              const isSelected = inputs.builtUpArea === preset && !areaError;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onQuickSelectArea(preset)}
                  className={`min-h-[40px] px-2 py-1.5 text-xs font-mono tabular-nums rounded-[4px] border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 ${
                    isSelected
                      ? 'bg-[#F2F6F4] border-[#2D5A4C] text-[#2D5A4C] font-medium'
                      : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#5C5A54] hover:border-[#C8C2B8] hover:text-[#1C1B18]'
                  }`}
                >
                  {formatArea(preset)}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Configuration (BHK) */}
        <div>
          <span
            id="bhk-selector-label"
            className="block text-sm font-medium text-[#1C1B18] mb-2"
          >
            Configuration (BHK)
          </span>
          <div
            role="radiogroup"
            aria-labelledby="bhk-selector-label"
            className="grid grid-cols-4 border border-[#E5E2DC] rounded-[4px] overflow-hidden divide-x divide-[#E5E2DC]"
          >
            {BHK_OPTIONS.map((option) => {
              const isSelected = inputs.bhk === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onBhkChange(option.value)}
                  className={`min-h-[44px] px-2 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2D5A4C]/40 ${
                    isSelected
                      ? 'bg-[#2D5A4C] text-white'
                      : 'bg-[#FAF9F6] text-[#1C1B18] hover:bg-[#F2F0EB]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Bathrooms */}
        <div>
          <span
            id="bathrooms-selector-label"
            className="block text-sm font-medium text-[#1C1B18] mb-2"
          >
            Bathrooms
          </span>
          <div
            role="radiogroup"
            aria-labelledby="bathrooms-selector-label"
            className="grid grid-cols-4 border border-[#E5E2DC] rounded-[4px] overflow-hidden divide-x divide-[#E5E2DC]"
          >
            {BATHROOM_OPTIONS.map((option) => {
              const isSelected = inputs.bathrooms === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onBathroomsChange(option.value)}
                  className={`min-h-[44px] px-2 py-2.5 text-sm font-mono tabular-nums font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2D5A4C]/40 ${
                    isSelected
                      ? 'bg-[#2D5A4C] text-white'
                      : 'bg-[#FAF9F6] text-[#1C1B18] hover:bg-[#F2F0EB]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Property Age */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label
              htmlFor="property-age-slider"
              className="block text-sm font-medium text-[#1C1B18]"
            >
              Property Age
            </label>
            <span className="font-mono text-sm tabular-nums font-medium text-[#1C1B18]">
              {inputs.propertyAge}{' '}
              <span className="font-sans font-normal text-[#5C5A54]">
                {inputs.propertyAge === 1 ? 'year' : 'years'}
                {inputs.propertyAge === 0 ? ' (New)' : ''}
              </span>
            </span>
          </div>

          <input
            id="property-age-slider"
            type="range"
            min={MIN_PROPERTY_AGE}
            max={MAX_PROPERTY_AGE}
            step={1}
            value={inputs.propertyAge}
            onChange={(e) => onPropertyAgeChange(Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #2D5A4C 0%, #2D5A4C ${ageProgressPct}%, #E5E2DC ${ageProgressPct}%, #E5E2DC 100%)`,
            }}
            className="editorial-slider"
          />

          <div className="mt-2 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#5C5A54]">
            <span>0 yrs</span>
            <span>5 yrs</span>
            <span>10 yrs</span>
            <span>15 yrs</span>
            <span>20 yrs</span>
            <span>25 yrs</span>
          </div>
        </div>

        {/* 6. Calculate Estimate Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full min-h-[46px] px-6 py-3 bg-[#2D5A4C] hover:bg-[#23473C] active:bg-[#1C3A31] text-white text-sm font-medium rounded-[4px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C] focus-visible:ring-offset-2"
          >
            Calculate Estimate
          </button>
        </div>
      </form>
    </section>
  );
}
