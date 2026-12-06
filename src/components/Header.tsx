import { ActiveTab, Navigation } from './Navigation';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  return (
    <header className="bg-white border-b border-[#E5E2DC]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-8">
          <div className="pt-4 pb-1 sm:py-4 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('calculator')}
              className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 rounded-[2px]"
            >
              <span className="block font-serif text-[22px] sm:text-2xl font-medium tracking-[-0.015em] text-[#1C1B18] leading-tight">
                Dream Estates
              </span>
              <span className="block text-xs text-[#5C5A54] mt-0.5 tracking-[0.01em]">
                Residential Valuation &amp; Market Analytics
              </span>
            </button>
          </div>

          <Navigation activeTab={activeTab} onSelectTab={onSelectTab} />
        </div>
      </div>
    </header>
  );
}
