import { useMemo, useState } from 'react';
import {
  BathroomOption,
  BhkOption,
  calculatePropertyValuation,
  MAX_BUILT_UP_AREA,
  MIN_BUILT_UP_AREA,
  PropertyInputs,
} from '../engine/pricingEngine';
import { CrossLocalityComparison } from './CrossLocalityComparison';
import { PropertySpecifications } from './PropertySpecifications';
import { SavedScenario, SavedScenarios } from './SavedScenarios';
import { ValuationOutput } from './ValuationOutput';

interface ValuationCalculatorProps {
  inputs: PropertyInputs;
  savedScenarios: SavedScenario[];
  onUpdateInputs: (updater: (prev: PropertyInputs) => PropertyInputs) => void;
  onSaveScenario: (scenario: SavedScenario) => void;
  onRemoveScenario: (id: string) => void;
  onClearScenarios: () => void;
}

function buildScenarioId(inputs: PropertyInputs): string {
  return `${inputs.localityId}-${inputs.builtUpArea}-${inputs.bhk}-${inputs.bathrooms}-${inputs.propertyAge}`;
}

export function ValuationCalculator({
  inputs,
  savedScenarios,
  onUpdateInputs,
  onSaveScenario,
  onRemoveScenario,
  onClearScenarios,
}: ValuationCalculatorProps) {
  const [areaInputText, setAreaInputText] = useState<string>(String(inputs.builtUpArea));
  const [areaError, setAreaError] = useState<string | null>(null);
  const [calculationPulse, setCalculationPulse] = useState<number>(0);

  const valuation = useMemo(() => calculatePropertyValuation(inputs), [inputs]);
  const currentScenarioId = buildScenarioId(inputs);
  const isScenarioSaved = savedScenarios.some((item) => item.id === currentScenarioId);
  const canSaveMoreScenarios = savedScenarios.length < 4;

  const validateArea = (raw: string): { valid: boolean; numeric?: number; message?: string } => {
    const trimmed = raw.trim();
    if (trimmed === '') {
      return {
        valid: false,
        message: `Enter a built-up area between ${MIN_BUILT_UP_AREA.toLocaleString('en-IN')} and ${MAX_BUILT_UP_AREA.toLocaleString('en-IN')} sq. ft.`,
      };
    }

    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed) || parsed < 0) {
      return {
        valid: false,
        message: 'Built-up area must be a positive number.',
      };
    }

    if (parsed < MIN_BUILT_UP_AREA || parsed > MAX_BUILT_UP_AREA) {
      return {
        valid: false,
        message: `Built-up area must remain between ${MIN_BUILT_UP_AREA.toLocaleString('en-IN')} and ${MAX_BUILT_UP_AREA.toLocaleString('en-IN')} sq. ft.`,
      };
    }

    return { valid: true, numeric: Math.round(parsed) };
  };

  const handleLocalityChange = (localityId: string) => {
    onUpdateInputs((prev) => ({ ...prev, localityId }));
  };

  const handleAreaTextChange = (value: string) => {
    setAreaInputText(value);
    const check = validateArea(value);
    if (check.valid && check.numeric !== undefined) {
      setAreaError(null);
      onUpdateInputs((prev) => ({ ...prev, builtUpArea: check.numeric! }));
    } else {
      setAreaError(check.message ?? 'Invalid built-up area.');
    }
  };

  const handleAreaBlur = () => {
    const check = validateArea(areaInputText);
    if (check.valid && check.numeric !== undefined) {
      setAreaInputText(String(check.numeric));
      setAreaError(null);
    }
  };

  const handleQuickSelectArea = (area: number) => {
    setAreaInputText(String(area));
    setAreaError(null);
    onUpdateInputs((prev) => ({ ...prev, builtUpArea: area }));
  };

  const handleBhkChange = (bhk: BhkOption) => {
    onUpdateInputs((prev) => ({ ...prev, bhk }));
  };

  const handleBathroomsChange = (bathrooms: BathroomOption) => {
    onUpdateInputs((prev) => ({ ...prev, bathrooms }));
  };

  const handlePropertyAgeChange = (propertyAge: number) => {
    onUpdateInputs((prev) => ({ ...prev, propertyAge }));
  };

  const handleCalculateSubmit = () => {
    const check = validateArea(areaInputText);
    if (!check.valid || check.numeric === undefined) {
      setAreaError(check.message ?? 'Invalid built-up area.');
      return;
    }

    setAreaError(null);
    setAreaInputText(String(check.numeric));
    onUpdateInputs((prev) => ({ ...prev, builtUpArea: check.numeric! }));
    setCalculationPulse((count) => count + 1);
  };

  const handleSaveCurrentScenario = () => {
    if (isScenarioSaved || !canSaveMoreScenarios) return;
    onSaveScenario({
      id: currentScenarioId,
      inputs: { ...inputs },
      result: valuation,
    });
  };

  const handleLoadScenario = (loadedInputs: PropertyInputs) => {
    setAreaInputText(String(loadedInputs.builtUpArea));
    setAreaError(null);
    onUpdateInputs(() => ({ ...loadedInputs }));
    setCalculationPulse((count) => count + 1);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-6">
          <PropertySpecifications
            inputs={inputs}
            areaInputText={areaInputText}
            areaError={areaError}
            onLocalityChange={handleLocalityChange}
            onAreaTextChange={handleAreaTextChange}
            onAreaBlur={handleAreaBlur}
            onQuickSelectArea={handleQuickSelectArea}
            onBhkChange={handleBhkChange}
            onBathroomsChange={handleBathroomsChange}
            onPropertyAgeChange={handlePropertyAgeChange}
            onCalculateSubmit={handleCalculateSubmit}
          />
        </div>

        <div className="lg:col-span-6">
          <ValuationOutput
            inputs={inputs}
            result={valuation}
            calculationPulse={calculationPulse}
            isScenarioSaved={isScenarioSaved}
            canSaveMoreScenarios={canSaveMoreScenarios}
            onSaveScenario={handleSaveCurrentScenario}
          />
        </div>
      </div>

      <SavedScenarios
        scenarios={savedScenarios}
        onLoadScenario={handleLoadScenario}
        onRemoveScenario={onRemoveScenario}
        onClearAll={onClearScenarios}
      />

      <CrossLocalityComparison
        inputs={inputs}
        currentEstimatedPrice={valuation.estimatedPrice}
        onSelectLocality={handleLocalityChange}
      />
    </div>
  );
}
