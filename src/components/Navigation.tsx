export type ActiveTab = 'calculator' | 'trends' | 'notes';

interface NavigationProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'calculator', label: 'Valuation Calculator' },
  { id: 'trends', label: 'Market Trends' },
  { id: 'notes', label: 'Model Notes' },
];

export function Navigation({ activeTab, onSelectTab }: NavigationProps) {
  return (
    <nav aria-label="Primary navigation" className="w-full sm:w-auto">
      <div className="flex items-center justify-between sm:justify-end gap-1 sm:gap-7 border-t border-[#E5E2DC] sm:border-t-0 pt-2 sm:pt-0">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative py-2.5 sm:py-5 px-1 text-[13px] sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A4C]/30 rounded-[2px] ${
                isActive
                  ? 'text-[#2D5A4C]'
                  : 'text-[#5C5A54] hover:text-[#1C1B18]'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity duration-150 ${
                  isActive ? 'bg-[#2D5A4C] opacity-100' : 'bg-transparent opacity-0'
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
