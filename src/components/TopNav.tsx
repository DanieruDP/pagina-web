export type AppRoute = 'storefront' | 'collections' | 'lookbook' | 'boutiques';

interface TopNavProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: { id: AppRoute; label: string }[] = [
  { id: 'storefront', label: 'Storefront' },
  { id: 'collections', label: 'Collections' },
  { id: 'lookbook', label: 'Lookbook' },
  { id: 'boutiques', label: 'Boutiques' },
];

export function TopNav({ activeRoute, onNavigate, bagCount, onOpenBag }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 ecrin-glass border-b border-[#EAE6DF]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('storefront')}
          className="font-display text-lg font-medium tracking-[-0.02em] text-[#111111] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          L’Écrin Minimal
        </button>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-sm font-normal tracking-[-0.005em] whitespace-nowrap shrink-0 cursor-pointer ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
                  isActive ? 'text-[#111111] font-medium' : 'text-[#5E5E5E] hover:text-[#111111]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#111111]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="h-10 px-5 rounded-full bg-[#111111] text-white text-xs font-medium tracking-[0.04em] uppercase whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] tabular-nums"
          >
            Bag ({bagCount})
          </button>
        </div>
      </div>
    </header>
  );
}
