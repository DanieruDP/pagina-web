import { BookOpen, Grid2x2, Home, MapPin, ShoppingBag } from 'lucide-react';
import { AppRoute } from './TopNav';

interface MobileBottomNavProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  bagCount: number;
  onOpenBag: () => void;
}

export function MobileBottomNav({
  activeRoute,
  onNavigate,
  bagCount,
  onOpenBag,
}: MobileBottomNavProps) {
  const items: { id: AppRoute; label: string; icon: typeof Home }[] = [
    { id: 'storefront', label: 'Atelier', icon: Home },
    { id: 'collections', label: 'Catalog', icon: Grid2x2 },
    { id: 'lookbook', label: 'Lookbook', icon: BookOpen },
    { id: 'boutiques', label: 'Boutiques', icon: MapPin },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 ecrin-glass border-t border-[#EAE6DF] px-4 flex items-center justify-around"
      aria-label="Mobile Navigation"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeRoute === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            className={`relative flex flex-col items-center justify-center min-w-[44px] min-h-[44px] cursor-pointer ecrin-transition ${
              isActive ? 'text-[#111111]' : 'text-[#767676]'
            }`}
          >
            <Icon size={18} strokeWidth={1.25} />
            <span
              className={`mt-1 w-1 h-1 rounded-full transition-opacity ${
                isActive ? 'bg-[#111111] opacity-100' : 'opacity-0'
              }`}
              aria-hidden="true"
            />
          </button>
        );
      })}
      <button
        type="button"
        onClick={onOpenBag}
        aria-label={`Shopping bag with ${bagCount} items`}
        className="relative flex flex-col items-center justify-center min-w-[44px] min-h-[44px] text-[#111111] cursor-pointer"
      >
        <ShoppingBag size={18} strokeWidth={1.25} />
        <span className="mt-1 text-[10px] font-medium tabular-nums leading-none">{bagCount}</span>
      </button>
    </nav>
  );
}
