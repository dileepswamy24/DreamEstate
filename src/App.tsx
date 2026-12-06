import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MarketTrends } from './components/MarketTrends';
import { ModelNotes } from './components/ModelNotes';
import { ActiveTab } from './components/Navigation';
import { SavedScenario } from './components/SavedScenarios';
import { ValuationCalculator } from './components/ValuationCalculator';
import { LOCALITIES } from './data/marketData';
import { PropertyInputs } from './engine/pricingEngine';

const DEFAULT_PROPERTY_INPUTS: PropertyInputs = {
  localityId: LOCALITIES[0].id, // Indiranagar
  builtUpArea: 1200,
  bhk: 2,
  bathrooms: 2,
  propertyAge: 5,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('calculator');
  const [propertyInputs, setPropertyInputs] = useState<PropertyInputs>(
    DEFAULT_PROPERTY_INPUTS
  );
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>([]);

  const handleSaveScenario = (scenario: SavedScenario) => {
    setSavedScenarios((prev) => {
      if (prev.length >= 4 || prev.some((item) => item.id === scenario.id)) {
        return prev;
      }
      return [...prev, scenario];
    });
  };

  const handleRemoveScenario = (id: string) => {
    setSavedScenarios((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearScenarios = () => {
    setSavedScenarios([]);
  };

  const handleSelectLocalityFromTrends = (localityId: string) => {
    setPropertyInputs((prev) => ({ ...prev, localityId }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1B18]">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="flex-1 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-4">
        {activeTab === 'calculator' && (
          <ValuationCalculator
            inputs={propertyInputs}
            savedScenarios={savedScenarios}
            onUpdateInputs={setPropertyInputs}
            onSaveScenario={handleSaveScenario}
            onRemoveScenario={handleRemoveScenario}
            onClearScenarios={handleClearScenarios}
          />
        )}

        {activeTab === 'trends' && (
          <MarketTrends
            currentInputs={propertyInputs}
            onSelectLocality={handleSelectLocalityFromTrends}
          />
        )}

        {activeTab === 'notes' && <ModelNotes />}
      </main>

      <Footer />
    </div>
  );
}
